package com.tregz.tremenz.ui.label

import androidx.compose.runtime.Composable

/** Resolves [key] to the localized string backing it on the current platform. */
@Composable
expect fun labelText(key: LabelKey): String
