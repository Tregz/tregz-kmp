package com.miksing.dsp

import com.miksing.AudioSeparator
import com.miksing.SeparationMode
import com.miksing.SeparationResult
import com.miksing.SeparationProgress
import kotlinx.coroutines.CancellationException
import kotlinx.coroutines.currentCoroutineContext
import kotlinx.coroutines.ensureActive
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
            val layout = DspWavReader.parseStereo16(audioData)
            val resultBytes = processWav(audioData, layout, mode)
            SeparationResult.Success(
                stems = mapOf(mode to resultBytes),
                sampleRate = layout.sampleRate,
                channels = 2
            )
        } catch (e: CancellationException) {
            throw e
        } catch (e: OutOfMemoryError) {
            SeparationResult.Failure(IllegalStateException("Audio file is too large to process on this device", e))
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
            val layout = DspWavReader.parseStereo16(audioData)
            val resultBytes = processWav(audioData, layout, mode) { progress ->
                emit(SeparationProgress.Working(progress * 100f))
            }
            emit(
                SeparationProgress.Done(
                    SeparationResult.Success(
                        stems = mapOf(mode to resultBytes),
                        sampleRate = layout.sampleRate,
                        channels = 2
                    )
                )
            )
        } catch (e: CancellationException) {
            throw e
        } catch (e: OutOfMemoryError) {
            emit(SeparationProgress.Error(IllegalStateException("Audio file is too large to process on this device", e)))
        } catch (e: Throwable) {
            emit(SeparationProgress.Error(e))
        }
    }

    private suspend fun processWav(
        audioData: ByteArray,
        layout: DspWavLayout,
        mode: SeparationMode,
        progressCallback: (suspend (Float) -> Unit)? = null
    ): ByteArray {
        val pcmStart = layout.pcmStart
        val resultBytes = audioData.copyOf()
        val totalFrames = layout.dataSize / 4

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

            if (i >= nextReportThreshold) {
                nextReportThreshold += reportInterval
                // Cooperative cancellation point so a cancelled job stops mid-track.
                currentCoroutineContext().ensureActive()
                progressCallback?.invoke(i.toFloat() / totalFrames)
            }
        }

        progressCallback?.invoke(1.0f)
        return resultBytes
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
}
