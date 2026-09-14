package com.miksing.app

import java.io.File
import java.io.FileOutputStream
import kotlin.math.PI
import kotlin.math.sin

object AudioGenerator {
    fun generateDemoWav(outputFile: File) {
        val sampleRate = 44100
        val durationSeconds = 5
        val numSamples = sampleRate * durationSeconds
        val pcmDataSize = numSamples * 4 // 2 channels, 16-bit (2 bytes) per sample
        val headerSize = 44
        val wavBytes = ByteArray(headerSize + pcmDataSize)

        // Write WAV Header
        writeAsciiString(wavBytes, 0, "RIFF")
        writeIntLE(wavBytes, 4, headerSize + pcmDataSize - 8)
        writeAsciiString(wavBytes, 8, "WAVE")

        writeAsciiString(wavBytes, 12, "fmt ")
        writeIntLE(wavBytes, 16, 16)      // Subchunk1Size
        writeShortLE(wavBytes, 20, 1)     // AudioFormat (PCM = 1)
        writeShortLE(wavBytes, 22, 2)     // NumChannels (Stereo = 2)
        writeIntLE(wavBytes, 24, sampleRate) // SampleRate
        writeIntLE(wavBytes, 28, sampleRate * 4) // ByteRate (SampleRate * NumChannels * BitsPerSample/8)
        writeShortLE(wavBytes, 32, 4)     // BlockAlign (NumChannels * BitsPerSample/8)
        writeShortLE(wavBytes, 34, 16)    // BitsPerSample (16)

        writeAsciiString(wavBytes, 36, "data")
        writeIntLE(wavBytes, 40, pcmDataSize)

        // Generate and write audio data
        for (i in 0 until numSamples) {
            // Vocals: 440 Hz Sine Wave (center panned)
            val vocalSample = (10000.0 * sin(2.0 * PI * 440.0 * i / sampleRate)).toInt()

            // Instruments: 220 Hz Triangle Wave (side panned: Left - Right out-of-phase)
            val t = (i * 220.0 / sampleRate) % 1.0
            val triVal = if (t < 0.25) {
                4.0 * t
            } else if (t < 0.75) {
                2.0 - 4.0 * t
            } else {
                4.0 * t - 4.0
            }
            val instrumentSample = (10000.0 * triVal).toInt()

            val left = (vocalSample + instrumentSample).coerceIn(-32768, 32767).toShort()
            val right = (vocalSample - instrumentSample).coerceIn(-32768, 32767).toShort()

            val offset = headerSize + (i * 4)
            writeShortLE(wavBytes, offset, left)
            writeShortLE(wavBytes, offset + 2, right)
        }

        FileOutputStream(outputFile).use { fos ->
            fos.write(wavBytes)
        }
    }

    private fun writeAsciiString(bytes: ByteArray, offset: Int, value: String) {
        for (i in value.indices) {
            bytes[offset + i] = value[i].code.toByte()
        }
    }

    private fun writeShortLE(bytes: ByteArray, index: Int, value: Short) {
        val intVal = value.toInt()
        bytes[index] = (intVal and 0xFF).toByte()
        bytes[index + 1] = ((intVal ushr 8) and 0xFF).toByte()
    }

    private fun writeIntLE(bytes: ByteArray, index: Int, value: Int) {
        bytes[index] = (value and 0xFF).toByte()
        bytes[index + 1] = ((value ushr 8) and 0xFF).toByte()
        bytes[index + 2] = ((value ushr 16) and 0xFF).toByte()
        bytes[index + 3] = ((value ushr 24) and 0xFF).toByte()
    }
}
