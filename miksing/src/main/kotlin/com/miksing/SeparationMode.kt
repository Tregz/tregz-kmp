package com.miksing

/**
 * Represents the desired output of the audio source separation.
 */
enum class SeparationMode {
    /**
     * Extract vocals (Acapella version).
     */
    VOCALS,

    /**
     * Extract backing tracks/instruments (Instrumental/Karaoke version).
     */
    INSTRUMENTAL
}
