package com.tregz.tremenz.ui.display

import androidx.compose.runtime.Composable

/**
 * True when rotating to landscape should hand the whole viewport to playback.
 *
 * Handset targets do; tablets and foldables keep the scaffold. A browser window is landscape
 * almost all of the time, so the Web shell would otherwise never show its navigation at all —
 * there it keeps the scaffold and plays inline.
 */
@Composable
expect fun isImmersiveLandscape(): Boolean
