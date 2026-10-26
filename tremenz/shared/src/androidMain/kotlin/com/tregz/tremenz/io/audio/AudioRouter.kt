package com.tregz.tremenz.io.audio

import android.annotation.SuppressLint
import android.content.Context
import android.media.AudioDeviceInfo
import android.os.Build
import android.util.Log
import androidx.compose.runtime.Composable
import androidx.compose.runtime.remember
import androidx.compose.ui.platform.LocalContext

@Composable
actual fun rememberAudioRouter(): AudioRouter {
    val context = LocalContext.current
    return remember(context) { AudioRouterDevice(context) }
}

/**
 * Communication-device routing, available from Android 12. Below that the platform offers no
 * picker, so the list stays empty and selection is a no-op.
 */
@SuppressLint("NewApi")
private class AudioRouterDevice(private val context: Context) : AudioRouter {

    /** Last listed devices, kept so [select] can map an [AudioOutput.id] back to its device. */
    private var devices: List<AudioDeviceInfo> = emptyList()

    override fun outputs(): List<AudioOutput> {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.S) return emptyList()
        devices = AudioHelper.getAudioManager(context)?.outputs.orEmpty()
        return devices.map { AudioOutput(it.id, it.productName.toString(), it.typeName) }
    }

    override fun select(output: AudioOutput) {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.S) return
        val device = devices.firstOrNull { it.id == output.id } ?: return
        val accepted = AudioHelper.getAudioManager(context)?.setCommunicationDevice(device)
        if (accepted == false) Log.w("AudioRouter", "Output ${output.id} refused by the system")
    }
}
