package com.tregz.tremenz.io.utils

import android.os.Build
import com.tregz.tremenz.io.providers.BuildProvider

object BuildUtil : BuildProvider {

    private const val GENERIC = "generic"
    private const val GOOGLE_SDK = "google_sdk"
    private const val GOOGLE_PHONE = "sdk_gphone_"

    val isEmulator: Boolean
        get() = ((Build.FINGERPRINT.startsWith("google/$GOOGLE_PHONE")
                && Build.FINGERPRINT.endsWith(":user/release-keys")
                && Build.MANUFACTURER == "Google"
                && Build.PRODUCT.startsWith(GOOGLE_PHONE)
                && Build.BRAND == "google"
                && Build.MODEL.startsWith(GOOGLE_PHONE))
                || Build.FINGERPRINT.startsWith(GENERIC)
                || Build.FINGERPRINT.startsWith("unknown")
                || Build.MODEL.contains(GOOGLE_SDK)
                || Build.MODEL.contains("Emulator")
                || Build.MODEL.contains("Android SDK built for x86")
                || Build.MANUFACTURER.contains("Genymotion")
                || Build.BRAND.startsWith(GENERIC) && Build.DEVICE.startsWith(GENERIC)
                || GOOGLE_SDK == Build.PRODUCT)


    override fun getSdkVersion(): Int = Build.VERSION.SDK_INT
}