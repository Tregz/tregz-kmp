package com.tregz.quiz.compose.di

import androidx.compose.runtime.Composable
import androidx.compose.ui.platform.LocalInspectionMode

class RuntimeJs : Runtime {

    @Composable
    override fun getContext(): Any? = null

    @Composable
    override fun isPreview(): Boolean {
        return LocalInspectionMode.current
    }
}

actual val runtime: Runtime = RuntimeJs()