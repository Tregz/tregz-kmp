package com.tregz.robbins.ui

import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import com.tregz.design.theme.ThemeBrand
import com.tregz.design.theme.ThemeColor
import com.tregz.design.theme.TregzShapes

// The canvas is light-only: the pages draw their own dark sections with private palettes.
private val RobbinsScheme = ThemeColor.light(
    ThemeBrand(
        primary = Color(0xFF216344),
        onPrimary = Color.White,
        primaryContainer = Color(0xFFD6EDDD),
        onPrimaryContainer = Color(0xFF2D490B),
        tertiary = Color(0xFF4F6E12),
        onTertiary = Color.White,
        tertiaryContainer = Color(0xFFD4EC9A),
        onTertiaryContainer = Color(0xFF1B2900),
        surface = Color.White,
        onSurface = Color(0xFF1B1C18),
        onSurfaceVariant = Color(0xFF4F6E12)
    )
)

@Composable
fun Theme(forest: Boolean = true, content: @Composable () -> Unit) {
    MaterialTheme(colorScheme = RobbinsScheme, shapes = TregzShapes) {
        Surface(
            color = MaterialTheme.colorScheme.surface,
            modifier = Modifier.fillMaxSize()
        ) {
            Box(
                modifier = Modifier.fillMaxSize()
            ) {
                // Only the landing screen shows the forest; other screens cover it entirely.
                if (forest) Forest()
                content()
            }
        }
    }
}
