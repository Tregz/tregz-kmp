package com.tregz.quiz.compose.di

import androidx.compose.runtime.Composable
import platform.Foundation.NSProcessInfo

class RuntimeIOS : Runtime {

    @Composable
    override fun isPreview(): Boolean {
        return NSProcessInfo.processInfo.environment["XCODE_RUNNING_FOR_PLAYGROUNDS"] == "1"
    }

    @Composable
    override fun getContext(): Any? = null
}

actual val runtime: Runtime = RuntimeIOS()