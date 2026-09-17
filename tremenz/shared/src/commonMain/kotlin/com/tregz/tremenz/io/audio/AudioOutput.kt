package com.tregz.tremenz.io.audio

/**
 * A selectable playback destination, flattened out of the platform device description so shared UI
 * can list it. [id] is only meaningful to the [AudioRouter] that produced it.
 */
data class AudioOutput(
    val id: Int,
    val name: String,
    val type: String
)
