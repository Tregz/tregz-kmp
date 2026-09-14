package com.miksing.dsp

import com.miksing.AudioSeparator
import com.miksing.SeparationMode
import com.miksing.SeparationResult
import com.miksing.SeparationProgress
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.flow

/**
 * Local DSP implementation of audio separation using Phase Cancellation.
 *
 * This performs Center Channel Cancellation (for Instrumentals) and Center
 * Extraction (for Vocals/Acapella) on 16-bit stereo PCM WAV files.
 *
 * NOTE: This is a time-domain mathematical approximation and works offline
 * without any external servers or ML libraries. It assumes the input is a
 * valid stereo 16-bit PCM WAV file.
 */
class LocalDspSeparator : AudioSeparator {

    override suspend fun separate(
        audioData: ByteArray,
        mode: SeparationMode
    ): SeparationResult {
        return try {
            val resultBytes = processWav(audioData, mode)
            SeparationResult.Success(
                stems = mapOf(mode to resultBytes),
                sampleRate = readIntLE(audioData, findFmtChunkOffset(audioData) + 12),
                channels = 2
            )
        } catch (e: Throwable) {
            SeparationResult.Failure(e)
        }
    }

    override fun separateWithProgress(
        audioData: ByteArray,
        mode: SeparationMode
    ): Flow<SeparationProgress> = flow {
        emit(SeparationProgress.Working(0f))
        try {
            val resultBytes = processWav(audioData, mode) { progress ->
                emit(SeparationProgress.Working(progress * 100f))
            }
            val fmtOffset = findFmtChunkOffset(audioData)
            emit(
                SeparationProgress.Done(
                    SeparationResult.Success(
                        stems = mapOf(mode to resultBytes),
                        sampleRate = readIntLE(audioData, fmtOffset + 12),
                        channels = 2
                    )
                )
            )
        } catch (e: Throwable) {
            emit(SeparationProgress.Error(e))
        }
    }

    private fun findFmtChunkOffset(audioData: ByteArray): Int {
        var offset = 12
        while (offset + 8 <= audioData.size) {
            val chunkId = readAsciiString(audioData, offset, 4)
            val chunkSize = readIntLE(audioData, offset + 4)
            if (chunkId == "fmt ") {
                return offset
            }
            offset += 8 + chunkSize
        }
        throw IllegalArgumentException("Could not find 'fmt ' chunk in WAV file")
    }

    private suspend fun processWav(
        audioData: ByteArray,
        mode: SeparationMode,
        progressCallback: (suspend (Float) -> Unit)? = null
    ): ByteArray {
        if (audioData.size < 44) {
            throw IllegalArgumentException("Audio data too short to be a valid WAV file")
        }
        if (readAsciiString(audioData, 0, 4) != "RIFF") {
            throw IllegalArgumentException("Not a valid RIFF file")
        }
        if (readAsciiString(audioData, 8, 4) != "WAVE") {
            throw IllegalArgumentException("Not a valid WAVE file")
        }

        var offset = 12
        var fmtOffset = -1
        var dataOffset = -1
        var dataSize = -1

        // Scan chunks
        while (offset + 8 <= audioData.size) {
            val chunkId = readAsciiString(audioData, offset, 4)
            val chunkSize = readIntLE(audioData, offset + 4)

            if (chunkId == "fmt ") {
                fmtOffset = offset
            } else if (chunkId == "data") {
                dataOffset = offset
                dataSize = chunkSize
                break
            }
            // Skip the chunk header (8 bytes) + its payload
            offset += 8 + chunkSize
        }

        if (fmtOffset == -1) {
            throw IllegalArgumentException("Could not find 'fmt ' chunk in WAV file")
        }
        if (dataOffset == -1) {
            throw IllegalArgumentException("Could not find 'data' chunk in WAV file")
        }

        val audioFormat = readShortLE(audioData, fmtOffset + 8)
        val numChannels = readShortLE(audioData, fmtOffset + 10)
        val bitsPerSample = readShortLE(audioData, fmtOffset + 22)

        if (audioFormat.toInt() != 1) {
            throw IllegalArgumentException("Only uncompressed PCM WAV is supported (format: $audioFormat)")
        }
        if (numChannels.toInt() != 2) {
            throw IllegalArgumentException("Vocal removal via DSP requires stereo audio (channels: $numChannels)")
        }
        if (bitsPerSample.toInt() != 16) {
            throw IllegalArgumentException("Only 16-bit samples are supported (bits: $bitsPerSample)")
        }

        val pcmStart = dataOffset + 8
        val pcmEnd = minOf(pcmStart + dataSize, audioData.size)
        val pcmSize = pcmEnd - pcmStart

        val resultBytes = audioData.copyOf()
        val totalFrames = pcmSize / 4

        // Inline execution block for suspension safety in Flow emitter
        var nextReportThreshold = 0
        val reportInterval = (totalFrames / 50).coerceAtLeast(1)

        for (i in 0 until totalFrames) {
            val frameOffset = pcmStart + (i * 4)
            if (frameOffset + 4 > audioData.size) break

            val left = readShortLE(audioData, frameOffset)
            val right = readShortLE(audioData, frameOffset + 2)

            val processedSample = when (mode) {
                SeparationMode.INSTRUMENTAL -> {
                    // Out-of-phase subtraction (L - R)
                    ((left.toInt() - right.toInt()) / 2).toShort()
                }
                SeparationMode.VOCALS -> {
                    // Center summation (L + R) / 2
                    ((left.toInt() + right.toInt()) / 2).toShort()
                }
            }

            writeShortLE(resultBytes, frameOffset, processedSample)
            writeShortLE(resultBytes, frameOffset + 2, processedSample)

            if (progressCallback != null && i >= nextReportThreshold) {
                nextReportThreshold += reportInterval
                progressCallback(i.toFloat() / totalFrames)
            }
        }

        progressCallback?.invoke(1.0f)
        return resultBytes
    }

    private fun readAsciiString(bytes: ByteArray, offset: Int, length: Int): String {
        val chars = CharArray(length) { i ->
            bytes[offset + i].toInt().toChar()
        }
        return chars.concatToString()
    }

    private fun readShortLE(bytes: ByteArray, index: Int): Short {
        val low = bytes[index].toInt() and 0xFF
        val high = bytes[index + 1].toInt() and 0xFF
        return ((high shl 8) or low).toShort()
    }

    private fun writeShortLE(bytes: ByteArray, index: Int, value: Short) {
        val intVal = value.toInt()
        bytes[index] = (intVal and 0xFF).toByte()
        bytes[index + 1] = ((intVal ushr 8) and 0xFF).toByte()
    }

    private fun readIntLE(bytes: ByteArray, index: Int): Int {
        val b0 = bytes[index].toInt() and 0xFF
        val b1 = bytes[index + 1].toInt() and 0xFF
        val b2 = bytes[index + 2].toInt() and 0xFF
        val b3 = bytes[index + 3].toInt() and 0xFF
        return (b3 shl 24) or (b2 shl 16) or (b1 shl 8) or b0
    }
}
