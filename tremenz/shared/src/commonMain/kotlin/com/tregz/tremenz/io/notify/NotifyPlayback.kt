package com.tregz.tremenz.io.notify

/**
 * The slice of the platform notification that shared UI drives. Android's `NotifyService`
 * implements it; targets without a notification shade simply pass null.
 */
fun interface NotifyPlayback {
    fun onPlayChanged(isPlaying: Boolean)
}
