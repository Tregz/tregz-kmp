package com.miksing

import kotlinx.coroutines.flow.Flow

/**
 * Common interface for performing vocal/instrumental separation on audio data.
 */
interface AudioSeparator {
    /**
     * Separates the given audio track.
     *
     * @param audioData Raw audio byte array (e.g. PCM WAV file data).
     * @param mode The separation mode (VOCALS, INSTRUMENTAL).
     * @return [SeparationResult] indicating success or failure.
     */
    suspend fun separate(
        audioData: ByteArray,
        mode: SeparationMode
    ): SeparationResult

    /**
     * Separates the audio with progress reporting via a [Flow].
     *
     * @param audioData Raw audio byte array.
     * @param mode The separation mode (VOCALS, INSTRUMENTAL).
     * @return A Flow of [SeparationProgress] objects indicating the status.
     */
    fun separateWithProgress(
        audioData: ByteArray,
        mode: SeparationMode
    ): Flow<SeparationProgress>
}
