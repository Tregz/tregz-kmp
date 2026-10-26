package com.tregz.tremenz.io.player

import android.media.MediaPlayer
import android.util.Log
import android.view.SurfaceHolder

/**
 * A `MediaPlayer` that tracks whether it has reached the Prepared state. Transport calls made in
 * Idle, Preparing, Stopped or Error state throw `IllegalStateException` on the raw class, so every
 * one of them is gated on [isPrepared] and swallowed with a log rather than crashing the host.
 */
class PlayerVideo : MediaPlayer(), SurfaceHolder.Callback {

    @Volatile
    var isPrepared = false
        private set

    /** Call from the `OnPreparedListener`, the only point where transport calls become legal. */
    fun markPrepared() {
        isPrepared = true
    }

    override fun reset() {
        isPrepared = false
        try {
            super.reset()
        } catch (e: IllegalStateException) {
            Log.w(TAG, "reset failed", e)
        }
    }

    override fun start() {
        if (!isPrepared) return
        try {
            super.start()
        } catch (e: IllegalStateException) {
            Log.w(TAG, "start failed", e)
        }
    }

    override fun pause() {
        if (!isPrepared) return
        try {
            super.pause()
        } catch (e: IllegalStateException) {
            Log.w(TAG, "pause failed", e)
        }
    }

    /**
     * Back to Idle rather than Stopped: `reset()` is legal in every state and also cancels a
     * `prepareAsync()` in flight, so a stopped video can never start itself later.
     */
    override fun stop() {
        reset()
    }

    override fun isPlaying(): Boolean {
        if (!isPrepared) return false
        return try {
            super.isPlaying()
        } catch (_: IllegalStateException) {
            false
        }
    }

    override fun release() {
        isPrepared = false
        super.release()
    }

    /** Seeks only once prepared; earlier requests belong in the `OnPreparedListener`. */
    fun seek(positionMs: Int) {
        if (!isPrepared) return
        try {
            seekTo(positionMs)
        } catch (e: IllegalStateException) {
            Log.w(TAG, "seekTo failed", e)
        }
    }

    /** Position in milliseconds, or 0 while unprepared. */
    val positionMs: Int
        get() {
            if (!isPrepared) return 0
            return try {
                currentPosition
            } catch (_: IllegalStateException) {
                0
            }
        }

    /** Media length in milliseconds, or [fallback] while unprepared or unknown. */
    fun durationOr(fallback: Long): Long {
        if (!isPrepared) return fallback
        return try {
            duration.toLong().takeIf { it > 0 } ?: fallback
        } catch (_: IllegalStateException) {
            fallback
        }
    }

    override fun surfaceCreated(p0: SurfaceHolder) {
        try {
            setDisplay(p0)
        } catch (e: IllegalStateException) {
            Log.w(TAG, "setDisplay failed", e)
        }
    }

    override fun surfaceChanged(p0: SurfaceHolder, p1: Int, p2: Int, p3: Int) {}

    override fun surfaceDestroyed(p0: SurfaceHolder) {
        try {
            setDisplay(null)
        } catch (e: IllegalStateException) {
            Log.w(TAG, "setDisplay failed", e)
        }
    }

    private companion object {
        const val TAG = "PlayerVideo"
    }
}
