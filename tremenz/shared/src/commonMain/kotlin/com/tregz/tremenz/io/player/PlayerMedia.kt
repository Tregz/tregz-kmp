package com.tregz.tremenz.io.player

/**
 * Transport controls shared UI needs from a video player. Android wraps `MediaPlayer` through
 * `PlayerVideo`; web wraps an `HTMLMediaElement`. The rendering surface itself is supplied
 * separately by `com.tregz.tremenz.ui.media.MediaSurface`.
 */
expect class PlayerMedia() {
    val isPlaying: Boolean

    fun start()

    fun pause()

    fun stop()
}
