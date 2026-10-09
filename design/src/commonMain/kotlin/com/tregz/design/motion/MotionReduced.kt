package com.tregz.design.motion

import androidx.compose.runtime.Composable

/**
 * True when the user asked the system for less motion: the animator scale is zero on Android,
 * `prefers-reduced-motion` on the web, Reduce Motion on iOS. Decorative loops should stop and
 * transitions should snap when it holds.
 */
@Composable
expect fun isReducedMotion(): Boolean
