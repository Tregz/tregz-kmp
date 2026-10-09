package com.tregz.tremenz.ui.display

import androidx.compose.runtime.Composable
import androidx.compose.ui.platform.LocalConfiguration

private const val TABLET_SMALLEST_WIDTH_DP = 600

/**
 * Rotating a phone is a deliberate request for full screen playback. Tablets and foldables have
 * room for playback and navigation side by side, so they keep the scaffold.
 */
@Composable
actual fun isImmersiveLandscape(): Boolean =
    LocalConfiguration.current.smallestScreenWidthDp < TABLET_SMALLEST_WIDTH_DP
