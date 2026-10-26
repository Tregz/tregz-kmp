package com.tregz.tremenz.io.receiver

import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent

class ReceiverMain : BroadcastReceiver() {

    override fun onReceive(p0: Context?, p1: Intent?) {
        val context = p0 ?: return
        // Pinned to this app so no other package can receive or spoof the relay.
        when (p1?.action) {
            ON_EXIT -> context.sendBroadcast(Intent(ON_EXIT).setPackage(context.packageName))
            ON_PLAY -> context.sendBroadcast(Intent(ON_PLAY).setPackage(context.packageName))
        }
    }

    companion object {
        const val ON_PLAY = "com.tregz.tremenz.action.PLAY"
        const val ON_EXIT = "com.tregz.tremenz.action.EXIT"
    }
}
