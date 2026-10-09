package com.tregz.quiz.compose.ui.component

import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.unit.Density
import androidx.compose.ui.unit.dp

private const val REFERENCE_WIDTH = 400
private const val REFERENCE_HEIGHT = 560
private const val MAX_SCALE = 2.2f

/**
 * Scales every dp and sp of [content] up when the window offers more room than a phone
 * portrait viewport. Never shrinks below 1x and keeps the user's font scale untouched.
 */
@Composable
fun Scale(content: @Composable () -> Unit) {
    BoxWithConstraints(Modifier.fillMaxSize()) {
        val scale = minOf(
            maxWidth / REFERENCE_WIDTH.dp,
            maxHeight / REFERENCE_HEIGHT.dp
        ).coerceIn(1f, MAX_SCALE)
        val density = LocalDensity.current
        CompositionLocalProvider(
            LocalDensity provides Density(density.density * scale, density.fontScale)
        ) {
            content()
        }
    }
}
