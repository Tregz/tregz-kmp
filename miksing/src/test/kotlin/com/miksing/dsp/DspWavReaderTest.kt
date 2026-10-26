package com.miksing.dsp

import com.miksing.SeparationMode
import com.miksing.SeparationResult
import kotlinx.coroutines.test.runTest
import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Assert.fail
import org.junit.Test

class DspWavReaderTest {

    private fun le32(value: Long): ByteArray = byteArrayOf(
        (value and 0xFF).toByte(),
        ((value shr 8) and 0xFF).toByte(),
        ((value shr 16) and 0xFF).toByte(),
        ((value shr 24) and 0xFF).toByte()
    )

    private fun le16(value: Int): ByteArray = byteArrayOf((value and 0xFF).toByte(), ((value shr 8) and 0xFF).toByte())

    private fun chunk(id: String, size: Long, body: ByteArray): ByteArray = id.encodeToByteArray() + le32(size) + body

    private fun fmtChunk(channels: Int = 2, bits: Int = 16, format: Int = 1): ByteArray = chunk(
        "fmt ", 16,
        le16(format) + le16(channels) + le32(44100) + le32(44100L * 4) + le16(4) + le16(bits)
    )

    private fun wav(vararg chunks: ByteArray): ByteArray {
        val body = chunks.fold(ByteArray(0)) { acc, c -> acc + c }
        return "RIFF".encodeToByteArray() + le32(4L + body.size) + "WAVE".encodeToByteArray() + body
    }

    private fun pcm(frames: Int) = ByteArray(frames * 4) { (it % 100).toByte() }

    private fun assertRejected(bytes: ByteArray, fragment: String) {
        try {
            DspWavReader.parse(bytes)
            fail("Expected rejection containing '$fragment'")
        } catch (e: IllegalArgumentException) {
            assertTrue("Unexpected message: ${e.message}", e.message!!.contains(fragment))
        }
    }

    @Test
    fun parsesCanonicalWav() {
        val layout = DspWavReader.parseStereo16(wav(fmtChunk(), chunk("data", 400, pcm(100))))
        assertEquals(44100, layout.sampleRate)
        assertEquals(400, layout.dataSize)
        assertEquals(layout.dataOffset + 8, layout.pcmStart)
    }

    @Test
    fun negativeChunkSizeTerminatesInsteadOfLooping() {
        // 0xFFFFFFF8 read as a signed Int is -8, which used to rewind the cursor to the same chunk.
        val bad = wav(chunk("junk", 0xFFFFFFF8L, ByteArray(40)), fmtChunk(), chunk("data", 400, pcm(100)))
        assertRejected(bad, "Corrupt WAV chunk")
    }

    @Test
    fun oddSizedChunkIsPadded() {
        val layout = DspWavReader.parse(
            wav(chunk("odd ", 3, byteArrayOf(1, 2, 3, 0)), fmtChunk(), chunk("data", 400, pcm(100)))
        )
        assertEquals(400, layout.dataSize)
    }

    @Test
    fun oversizedDataChunkIsClampedToPayload() {
        // Streamed WAVs declare 0xFFFFFFFF; the reader must not produce a negative or huge size.
        val layout = DspWavReader.parse(wav(fmtChunk(), chunk("data", 0xFFFFFFFFL, pcm(10))))
        assertEquals(40, layout.dataSize)
    }

    @Test
    fun emptyDataChunkIsRejected() {
        val bytes = wav(fmtChunk(), chunk("data", 0, ByteArray(0)), ByteArray(16))
        assertRejected(bytes, "no audio data")
    }

    @Test
    fun missingChunksAreReported() {
        assertRejected(wav(chunk("data", 400, pcm(100)), ByteArray(8)), "'fmt '")
        assertRejected(wav(fmtChunk(), chunk("list", 8, ByteArray(8)), ByteArray(8)), "'data'")
    }

    @Test
    fun chunkCountIsCapped() {
        val tiny = chunk("junk", 0, ByteArray(0))
        val many = Array(DspWavReader.MAX_CHUNKS + 5) { tiny }
        assertRejected(wav(*many, fmtChunk(), chunk("data", 400, pcm(100))), "too many chunks")
    }

    @Test
    fun separatorRejectsMonoAndMalformedInputWithoutHanging() = runTest {
        val mono = wav(fmtChunk(channels = 1), chunk("data", 400, pcm(100)))
        assertTrue(LocalDspSeparator().separate(mono, SeparationMode.VOCALS) is SeparationResult.Failure)
        val hostile = wav(chunk("junk", 0xFFFFFFF8L, ByteArray(40)), fmtChunk(), chunk("data", 400, pcm(100)))
        assertTrue(LocalDspSeparator().separate(hostile, SeparationMode.VOCALS) is SeparationResult.Failure)
    }
}
