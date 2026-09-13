package com.tregz.quiz.compose.io

import androidx.compose.runtime.retain.RetainObserver
import kotlinx.coroutines.CoroutineExceptionHandler
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.cancel

abstract class Retain : RetainObserver {
    private val handler = CoroutineExceptionHandler { _, ex -> println("Unhandled: $ex") }
    val scope = CoroutineScope(SupervisorJob() + Dispatchers.Main.immediate + handler)
    val detached = CoroutineScope(Dispatchers.Default + handler)

    override fun onEnteredComposition() {
        // do nothing
    }

    override fun onExitedComposition() {
        // do nothing
    }

    override fun onRetained() {
        // do nothing
    }

    override fun onRetired() {
        scope.cancel()
        detached.cancel()
    }

    override fun onUnused() {
        // do nothing
    }
}