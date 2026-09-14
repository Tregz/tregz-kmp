package com.miksing

/**
 * Represents the result of an audio separation task.
 */
sealed interface SeparationResult {
    /**
     * Successful separation.
     * @property stems Map of [SeparationMode] to the separated raw audio data (PCM/WAV bytes).
     * @property sampleRate Sample rate of the resulting audio (default 44100 Hz).
     * @property channels Number of channels (default 2 for stereo, 1 for mono).
     */
    data class Success(
        val stems: Map<SeparationMode, ByteArray>,
        val sampleRate: Int = 44100,
        val channels: Int = 2
    ) : SeparationResult {
        val vocals: ByteArray? get() = stems[SeparationMode.VOCALS]
        val instrumental: ByteArray? get() = stems[SeparationMode.INSTRUMENTAL]

        override fun equals(other: Any?): Boolean {
            if (this === other) return true
            if (other !is Success) return false
            if (sampleRate != other.sampleRate) return false
            if (channels != other.channels) return false
            
            // Compare maps manually to avoid deep array equality issues in default data class
            if (stems.size != other.stems.size) return false
            for ((key, value) in stems) {
                val otherValue = other.stems[key] ?: return false
                if (!value.contentEquals(otherValue)) return false
            }
            return true
        }

        override fun hashCode(): Int {
            var result = stems.keys.hashCode()
            result = 31 * result + sampleRate
            result = 31 * result + channels
            return result
        }
    }

    /**
     * Failed separation with an error.
     */
    data class Failure(val error: Throwable) : SeparationResult
}

/**
 * Represents the progress of a long-running audio separation task.
 */
sealed interface SeparationProgress {
    /**
     * Processing task in progress.
     * @property percentage Completed percentage from 0.0 to 100.0.
     */
    data class Working(val percentage: Float) : SeparationProgress

    /**
     * Task completed successfully.
     */
    data class Done(val result: SeparationResult) : SeparationProgress

    /**
     * Task failed.
     */
    data class Error(val throwable: Throwable) : SeparationProgress
}
