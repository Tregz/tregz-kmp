package com.tregz.tremenz.ui.display

import androidx.compose.runtime.Composable
import kotlinx.browser.window

/**
 * Read from the window once per composition. Phase 5 should back this with a resize listener so a
 * rotated tablet or a dragged window re-lays out.
 */
@Composable
actual fun isLandscape(): Boolean = window.innerWidth > window.innerHeight
