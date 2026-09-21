package com.tregz.tremenz.ui.media

import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier

/**
 * Hosts the YouTube IFrame player for [videoId] and reports its state back.
 *
 * [onStateChange] receives the raw IFrame API states shared UI already speaks: 0 ended, 1 playing,
 * 2 paused, 3 buffering.
 */
@Composable
expect fun MediaEmbedVideo(
    videoId: String,
    isPlaying: Boolean,
    onStateChange: (Int) -> Unit,
    onError: (Int) -> Unit,
    onEnding: () -> Unit,
    onAdDetected: () -> Unit,
    isContinuousMix: Boolean = true,
    modifier: Modifier = Modifier
)

/** Hosts the Mixcloud widget for the show at [url]. */
@Composable
expect fun MediaEmbedAudio(url: String?, modifier: Modifier = Modifier)
