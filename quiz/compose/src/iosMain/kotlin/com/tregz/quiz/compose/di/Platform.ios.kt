package com.tregz.quiz.compose.di

import platform.UIKit.UIDevice

class PlatformIOS : Platform {
    override val name: String
        get() {
            val device = UIDevice.currentDevice
            return device.systemName() + " " + device.systemVersion
        }
}

actual val platform: Platform = PlatformIOS()