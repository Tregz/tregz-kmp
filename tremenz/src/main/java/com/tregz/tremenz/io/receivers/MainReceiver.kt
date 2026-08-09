package com.tregz.tremenz.io.receivers

import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent

class MainReceiver : BroadcastReceiver() {

    override fun onReceive(p0: Context?, p1: Intent?) {
        when(p1?.action) {
            ON_EXIT -> p0?.sendBroadcast(Intent(ON_EXIT))
            ON_PLAY -> p0?.sendBroadcast(Intent(ON_PLAY))
        }
    }

    companion object {
        const val ON_PLAY = "onPlay"
        const val ON_EXIT = "onExit"
    }
}