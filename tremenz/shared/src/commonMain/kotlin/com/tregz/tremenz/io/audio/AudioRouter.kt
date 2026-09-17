package com.tregz.tremenz.io.audio

import androidx.compose.runtime.Composable

/** Lists and switches the platform's audio outputs. */
interface AudioRouter {

    fun outputs(): List<AudioOutput>

    fun select(output: AudioOutput)
}

/**
 * Supplies the router bound to the current composition. Android needs a `Context`, which is only
 * reachable from a composable scope, hence the `remember`-shaped factory.
 */
@Composable
expect fun rememberAudioRouter(): AudioRouter
