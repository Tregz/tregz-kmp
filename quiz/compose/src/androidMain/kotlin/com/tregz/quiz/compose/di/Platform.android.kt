package com.tregz.quiz.compose.di

import android.os.Build

class PlatformAndroid : Platform {
    override val name: String = "Android ${Build.VERSION.SDK_INT}"
}

actual val platform: Platform = PlatformAndroid()