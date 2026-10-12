package com.miksing.app.ui.theme

import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Shapes
import androidx.compose.material3.darkColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.dp

// Miksing is a dark-only studio UI, so one complete scheme serves every system setting.
private val DarkColorScheme = darkColorScheme(
    primary = NeonIndigo,
    onPrimary = Color.White,
    primaryContainer = Color(0xFF312E81),
    onPrimaryContainer = Color(0xFFE0E7FF),
    secondary = NeonCyan,
    onSecondary = Color(0xFF00363D),
    secondaryContainer = Color(0xFF0E4A55),
    onSecondaryContainer = Color(0xFFCFFAFE),
    tertiary = NeonMagenta,
    onTertiary = Color(0xFF3B0047),
    tertiaryContainer = Color(0xFF5B1A68),
    onTertiaryContainer = Color(0xFFFAE8FF),
    error = SoftRed,
    onError = Color.White,
    background = DarkBackground,
    onBackground = LightSlate,
    surface = DarkBackground,
    onSurface = LightSlate,
    surfaceVariant = CardBackground,
    onSurfaceVariant = MutedSlate,
    surfaceContainerLowest = DarkBackground,
    surfaceContainerLow = DarkBackground,
    surfaceContainer = CardBackground,
    surfaceContainerHigh = CardBackground,
    surfaceContainerHighest = Color(0xFF1E293B),
    outline = MutedSlate,
    outlineVariant = Color(0xFF334155)
)

private val MiksingShapes = Shapes(
    extraSmall = RoundedCornerShape(4.dp),
    small = RoundedCornerShape(8.dp),
    medium = RoundedCornerShape(16.dp),
    large = RoundedCornerShape(28.dp),
    extraLarge = RoundedCornerShape(36.dp)
)

@Composable
fun MiksingTheme(content: @Composable () -> Unit) {
    MaterialTheme(
        colorScheme = DarkColorScheme,
        shapes = MiksingShapes,
        content = content
    )
}
