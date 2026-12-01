package com.miksing.dsp

/**
 * Where the pieces of a RIFF/WAVE file live inside its byte array.
 *
 * @property dataOffset Offset of the `data` chunk header; the PCM payload starts at [pcmStart].
 * @property dataSize Payload size in bytes, clamped to what is actually present in the file.
 */
class DspWavLayout(
    val fmtOffset: Int,
    val audioFormat: Int,
    val channels: Int,
    val sampleRate: Int,
    val bitsPerSample: Int,
    val dataOffset: Int,
    val dataSize: Int
) {
    val pcmStart: Int get() = dataOffset + 8
}

/**
 * Single RIFF chunk walker shared by the import validator and the DSP separator.
 *
 * Chunk sizes are unsigned 32-bit values, odd-sized chunks are followed by a pad byte, and the
 * walk is bounded by both the file length and [MAX_CHUNKS], so a hostile size field can neither
 * rewind the cursor nor spin forever.
 */
object DspWavReader {
    const val MAX_CHUNKS = 256
    private const val MIN_WAV_BYTES = 44
    private const val FMT_MIN_SIZE = 16L

    /**
     * Parses [bytes] and returns the WAV layout.
     *
     * @throws IllegalArgumentException when the data is not a well-formed WAV (missing or
     * truncated `fmt `/`data` chunks, bad chunk sizes, empty payload).
     */
    fun parse(bytes: ByteArray): DspWavLayout {
        if (bytes.size < MIN_WAV_BYTES) {
            throw IllegalArgumentException("Audio data too short to be a valid WAV file")
        }
        if (readAscii(bytes, 0) != "RIFF") {
            throw IllegalArgumentException("Not a valid RIFF file")
        }
        if (readAscii(bytes, 8) != "WAVE") {
            throw IllegalArgumentException("Not a valid WAVE file")
        }

        var offset = 12L
        var chunkCount = 0
        var fmtOffset = -1
        var dataOffset = -1
        var dataSize = 0L

        while (offset + 8 <= bytes.size) {
            if (++chunkCount > MAX_CHUNKS) {
                throw IllegalArgumentException("WAV file has too many chunks")
            }
            val headerAt = offset.toInt()
            val chunkId = readAscii(bytes, headerAt)
            val chunkSize = readUIntLE(bytes, headerAt + 4)
            val bodyStart = offset + 8
            val remaining = bytes.size - bodyStart

            if (chunkId == "data") {
                // Streamed or truncated files declare more than they contain: clamp, never trust.
                dataOffset = headerAt
                dataSize = minOf(chunkSize, remaining)
                break
            }
            if (chunkSize > remaining) {
                throw IllegalArgumentException("Corrupt WAV chunk '$chunkId' (size $chunkSize exceeds file)")
            }
            if (chunkId == "fmt " && fmtOffset == -1) {
                if (chunkSize < FMT_MIN_SIZE) {
                    throw IllegalArgumentException("WAV 'fmt ' chunk is too small ($chunkSize bytes)")
                }
                fmtOffset = headerAt
            }
            // Chunks are word aligned: an odd payload is followed by one pad byte.
            offset = bodyStart + chunkSize + (chunkSize and 1L)
        }

        if (fmtOffset == -1) {
            throw IllegalArgumentException("Could not find 'fmt ' chunk in WAV file")
        }
        if (dataOffset == -1) {
            throw IllegalArgumentException("Could not find 'data' chunk in WAV file")
        }
        if (dataSize <= 0L) {
            throw IllegalArgumentException("WAV file contains no audio data")
        }

        val sampleRate = readUIntLE(bytes, fmtOffset + 12)
        if (sampleRate !in 1L..Int.MAX_VALUE.toLong()) {
            throw IllegalArgumentException("Invalid WAV sample rate: $sampleRate")
        }

        return DspWavLayout(
            fmtOffset = fmtOffset,
            audioFormat = readUShortLE(bytes, fmtOffset + 8),
            channels = readUShortLE(bytes, fmtOffset + 10),
            sampleRate = sampleRate.toInt(),
            bitsPerSample = readUShortLE(bytes, fmtOffset + 22),
            dataOffset = dataOffset,
            dataSize = dataSize.toInt()
        )
    }

    /**
     * Parses [bytes] and additionally requires uncompressed 16-bit stereo PCM, the only format
     * the DSP separator supports.
     */
    fun parseStereo16(bytes: ByteArray): DspWavLayout {
        val layout = parse(bytes)
        if (layout.audioFormat != 1) {
            throw IllegalArgumentException("Only uncompressed PCM WAV is supported (format: ${layout.audioFormat})")
        }
        if (layout.channels != 2) {
            throw IllegalArgumentException("Vocal removal via DSP requires stereo audio (channels: ${layout.channels})")
        }
        if (layout.bitsPerSample != 16) {
            throw IllegalArgumentException("Only 16-bit samples are supported (bits: ${layout.bitsPerSample})")
        }
        return layout
    }

    private fun readAscii(bytes: ByteArray, offset: Int): String = bytes.decodeToString(offset, offset + 4)

    private fun readUShortLE(bytes: ByteArray, index: Int): Int =
        (bytes[index].toInt() and 0xFF) or ((bytes[index + 1].toInt() and 0xFF) shl 8)

    private fun readUIntLE(bytes: ByteArray, index: Int): Long =
        (readUShortLE(bytes, index).toLong()) or (readUShortLE(bytes, index + 2).toLong() shl 16)
}
