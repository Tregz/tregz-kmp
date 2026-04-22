package com.tregz.compose.di

class PlatformJS : Platform {
    override val name: String = "Web with Kotlin/JS"
}

actual val platform: Platform = PlatformJS()