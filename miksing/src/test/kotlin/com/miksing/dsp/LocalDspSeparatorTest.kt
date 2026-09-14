package com.miksing.dsp

import com.miksing.SeparationMode
import com.miksing.SeparationResult
import kotlinx.coroutines.test.runTest
import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test

class LocalDspSeparatorTest {

    @Test
    fun testVocalRemovalAndCenterExtraction() = runTest {
        val leftChannels = shortArrayOf(100, 200, 300, 400, 500, 600, 700, 800, 900, 1000)
        val rightChannels = shortArrayOf(100, -200, 300, -400, 500, -600, 700, -800, 900, -1000)
        
        val wavBytes = createMockWav(leftChannels, rightChannels)
        val separator = LocalDspSeparator()

        // 1. Test Instrumental separation (L - R) / 2
        val instResult = separator.separate(wavBytes, SeparationMode.INSTRUMENTAL)
        assertTrue(instResult is SeparationResult.Success)
        val instSuccess = instResult as SeparationResult.Success
        val instBytes = instSuccess.stems[SeparationMode.INSTRUMENTAL]!!
        
        val instPcmStart = findDataChunkPcmStart(instBytes)
        for (i in leftChannels.indices) {
            val offset = instPcmStart + (i * 4)
            val outLeft = readShortLE(instBytes, offset)
            val outRight = readShortLE(instBytes, offset + 2)
            
            val expected = ((leftChannels[i].toInt() - rightChannels[i].toInt()) / 2).toShort()
            assertEquals("Instrumental Left channel frame $i failed", expected, outLeft)
            assertEquals("Instrumental Right channel frame $i failed", expected, outRight)
        }

        // 2. Test Vocal extraction (L + R) / 2
        val vocalResult = separator.separate(wavBytes, SeparationMode.VOCALS)
        assertTrue(vocalResult is SeparationResult.Success)
        val vocalSuccess = vocalResult as SeparationResult.Success
        val vocalBytes = vocalSuccess.stems[SeparationMode.VOCALS]!!
        
        val vocalPcmStart = findDataChunkPcmStart(vocalBytes)
        for (i in leftChannels.indices) {
            val offset = vocalPcmStart + (i * 4)
            val outLeft = readShortLE(vocalBytes, offset)
            val outRight = readShortLE(vocalBytes, offset + 2)
            
            val expected = ((leftChannels[i].toInt() + rightChannels[i].toInt()) / 2).toShort()
            assertEquals("Vocal Left channel frame $i failed", expected, outLeft)
            assertEquals("Vocal Right channel frame $i failed", expected, outRight)
        }
    }

    private fun findDataChunkPcmStart(bytes: ByteArray): Int {
        var offset = 12
        while (offset + 8 <= bytes.size) {
            val chunkId = readAsciiString(bytes, offset, 4)
            val chunkSize = readIntLE(bytes, offset + 4)
            if (chunkId == "data") {
                return offset + 8
            }
            offset += 8 + chunkSize
        }
        throw IllegalArgumentException("No data chunk found in result WAV")
    }

    private fun createMockWav(left: ShortArray, right: ShortArray): ByteArray {
        val pcmDataSize = left.size * 4 // 2 bytes Left + 2 bytes Right per sample
        val headerSize = 44
        val wav = ByteArray(headerSize + pcmDataSize)

        // RIFF Header
        writeAsciiString(wav, 0, "RIFF")
        writeIntLE(wav, 4, headerSize + pcmDataSize - 8)
        writeAsciiString(wav, 8, "WAVE")

        // Format Chunk
        writeAsciiString(wav, 12, "fmt ")
        writeIntLE(wav, 16, 16)      // fmt chunk size
        writeShortLE(wav, 20, 1)     // PCM format
        writeShortLE(wav, 22, 2)     // Stereo
        writeIntLE(wav, 24, 44100)   // Sample rate
        writeIntLE(wav, 28, 44100 * 4) // Byte rate (44100 * 2 channels * 16-bit / 8)
        writeShortLE(wav, 32, 4)     // Block align
        writeShortLE(wav, 34, 16)    // Bits per sample

        // Data Chunk
        writeAsciiString(wav, 36, "data")
        writeIntLE(wav, 40, pcmDataSize)

        // Write PCM data
        for (i in left.indices) {
            val offset = headerSize + (i * 4)
            writeShortLE(wav, offset, left[i])
            writeShortLE(wav, offset + 2, right[i])
        }

        return wav
    }

    private fun readAsciiString(bytes: ByteArray, offset: Int, length: Int): String {
        val chars = CharArray(length) { i ->
            bytes[offset + i].toInt().toChar()
        }
        return chars.concatToString()
    }

    private fun writeAsciiString(bytes: ByteArray, offset: Int, value: String) {
        for (i in value.indices) {
            bytes[offset + i] = value[i].code.toByte()
        }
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

    private fun writeIntLE(bytes: ByteArray, index: Int, value: Int) {
        bytes[index] = (value and 0xFF).toByte()
        bytes[index + 1] = ((value ushr 8) and 0xFF).toByte()
        bytes[index + 2] = ((value ushr 16) and 0xFF).toByte()
        bytes[index + 3] = ((value ushr 24) and 0xFF).toByte()
    }
}
