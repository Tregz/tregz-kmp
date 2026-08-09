package com.tregz.tremenz.io.cast

import android.util.Log
import com.google.android.gms.cast.framework.CastState
import com.google.android.gms.cast.framework.CastStateListener

class CastListener : CastStateListener {
    private val tag = this::class.simpleName

    override fun onCastStateChanged(p0: Int) {
        when (p0) {
            CastState.CONNECTED -> {
                Log.d(tag, "Cast device connected")
            }
            CastState.CONNECTING -> {
                Log.d(tag, "Connecting to cast device")
            }
            CastState.NOT_CONNECTED -> {
                Log.d(tag, "No cast device connected")
            }
            CastState.NO_DEVICES_AVAILABLE -> {
                Log.w(tag, "No cast devices available")
            }
        }
    }
}