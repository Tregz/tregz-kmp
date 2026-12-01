package com.tregz.design.theme

import androidx.compose.runtime.compositionLocalOf

/** The success roles of the active theme; modules provide it next to their `MaterialTheme`. */
val LocalThemeExtra = compositionLocalOf { ThemeColor.lightExtra }
