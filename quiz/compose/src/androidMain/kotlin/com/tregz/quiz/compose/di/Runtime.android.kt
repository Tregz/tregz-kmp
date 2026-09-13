package com.tregz.quiz.compose.di

import androidx.compose.runtime.Composable
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.LocalInspectionMode

class RuntimeAndroid : Runtime {

    @Composable
    override fun getContext(): Any? = LocalContext.current

    @Composable
    override fun isPreview(): Boolean {
        return LocalInspectionMode.current
    }
}

actual val runtime: Runtime = RuntimeAndroid()