package com.tregz.tremenz.ui.screen

import androidx.compose.runtime.Composable

/** True when the viewport is wider than it is tall, which switches playback to full screen. */
@Composable
expect fun isLandscape(): Boolean
