package com.tregz.tremenz.io.cast

import android.util.Log
import com.google.android.gms.cast.framework.CastSession
import com.google.android.gms.cast.framework.SessionManagerListener

abstract class CastManager : SessionManagerListener<CastSession> {

    override fun onSessionStarting(p0: CastSession) {
        Log.d(CastManager::class.simpleName, ::onSessionStarting.name)
    }

    override fun onSessionStartFailed(p0: CastSession, p1: Int) {
        Log.d(CastManager::class.simpleName, ::onSessionStartFailed.name)
    }

    override fun onSessionResuming(p0: CastSession, p1: String) {
        Log.d(CastManager::class.simpleName, ::onSessionResuming.name)
    }

    override fun onSessionResumeFailed(p0: CastSession, p1: Int) {
        Log.d(CastManager::class.simpleName, ::onSessionResumeFailed.name)
    }

    override fun onSessionSuspended(p0: CastSession, p1: Int) {
        Log.d(CastManager::class.simpleName, ::onSessionSuspended.name)
    }

    interface CastListener {
        fun onCastSessionStarted()
        fun onCastSessionEnding(position: Int)
        fun onNotificationPlayPressed() : Boolean
        fun onStopPlaying()
    }
}