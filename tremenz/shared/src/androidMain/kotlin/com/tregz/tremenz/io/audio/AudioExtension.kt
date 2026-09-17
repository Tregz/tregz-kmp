package com.tregz.tremenz.io.audio

import android.media.AudioDeviceInfo
import android.media.AudioManager
import android.os.Build
import androidx.annotation.RequiresApi
import com.tregz.tremenz.io.build.BuildUtil

val AudioDeviceInfo.typeName: String
    get() = when (type) {
        AudioDeviceInfo.TYPE_BUILTIN_SPEAKER -> "Built-in Speaker"
        AudioDeviceInfo.TYPE_WIRED_HEADSET -> "Wired Headset"
        AudioDeviceInfo.TYPE_BLUETOOTH_SCO -> "Bluetooth Headset (SCO)"
        AudioDeviceInfo.TYPE_BUILTIN_EARPIECE -> "Built-in Earpiece"
        AudioDeviceInfo.TYPE_USB_HEADSET -> "USB Headset"
        AudioDeviceInfo.TYPE_BLUETOOTH_A2DP -> "Bluetooth (A2DP)"
        // ... add other types as needed from the AudioDeviceInfo constants
        else -> "Unknown Device Type"
    }


val AudioManager.outputs: List<AudioDeviceInfo>
    @RequiresApi(Build.VERSION_CODES.S)
    get() = if (BuildUtil.getSdkVersion() >= Build.VERSION_CODES.S) {
        //mode = AudioManager.MODE_IN_COMMUNICATION
        availableCommunicationDevices.sortedBy { it != communicationDevice }
    } else {
        emptyList()
    }

var AudioManager.output: AudioDeviceInfo?
    @RequiresApi(Build.VERSION_CODES.S)
    get() = if (BuildUtil.getSdkVersion() >= Build.VERSION_CODES.S) {
        communicationDevice
    } else {
        null
    }
    @RequiresApi(Build.VERSION_CODES.S)
    set(value) {
        value?.let {
            if (BuildUtil.getSdkVersion() >= Build.VERSION_CODES.S) {
                // mode = AudioManager.MODE_IN_COMMUNICATION
                setCommunicationDevice(it)
            }
        }
    }
