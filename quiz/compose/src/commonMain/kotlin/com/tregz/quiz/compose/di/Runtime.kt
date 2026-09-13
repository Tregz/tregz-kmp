package com.tregz.quiz.compose.di

import androidx.compose.runtime.Composable

interface Runtime {

    @Composable
    fun getContext(): Any?

    @Composable
    fun isPreview(): Boolean
}

expect val runtime: Runtime