package com.tregz.reusable.di

import platform.Foundation.NSProcessInfo
import platform.UIKit.UIDevice

class PlatformIOS : Platform {
    override val name: String
        get() {
            val device = UIDevice.currentDevice
            return device.systemName() + " " + device.systemVersion
        }
}

actual val platform: Platform = PlatformIOS()