package com.tregz.tremenz.io.player

/**
 * Wraps [PlayerVideo] so shared UI sees only transport controls. The host keeps reaching for
 * [video] directly for the `MediaPlayer` surface — data sources, prepare, seek — which stays
 * Android-only.
 */
actual class PlayerMedia actual constructor() {

    val video: PlayerVideo by lazy { PlayerVideo() }

    actual val isPlaying: Boolean
        get() = video.isPlaying

    actual fun start() {
        video.start()
    }

    actual fun pause() {
        video.pause()
    }

    actual fun stop() {
        video.stop()
    }
}
