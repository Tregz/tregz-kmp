package com.tregz.tremenz.ui.theme

import androidx.compose.material3.ColorScheme
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.graphics.Color

private val BrandDarkScheme = darkColorScheme(
    primary = TremenzCoralBright,
    onPrimary = TremenzMaroonCrimson,
    primaryContainer = TremenzCrimsonContainerDark,
    onPrimaryContainer = TremenzCoralContainerLight,
    secondary = TremenzCoralBright,
    onSecondary = TremenzMaroonCrimson,
    tertiary = TremenzStageGold,
    onTertiary = TremenzStageGoldDark,
    background = TremenzBlack,
    onBackground = TremenzOnSurface,
    surface = TremenzBlack,
    onSurface = TremenzOnSurface,
    surfaceVariant = TremenzPlum,
    onSurfaceVariant = TremenzOnSurfaceVariant,
    surfaceContainerLowest = TremenzBlack,
    surfaceContainerLow = TremenzCard,
    surfaceContainer = TremenzCard,
    surfaceContainerHigh = TremenzCharcoal,
    surfaceContainerHighest = TremenzPlum,
    outline = TremenzOutline,
    outlineVariant = Color(0xFF484848)
)

private val BrandLightScheme = lightColorScheme(
    primary = TremenzOrange,
    onPrimary = Color.White,
    primaryContainer = TremenzOrangeContainerLight,
    onPrimaryContainer = Color(0xFF380D00),
    secondary = TremenzOrange,
    onSecondary = Color.White,
    tertiary = TremenzPlum,
    onTertiary = Color.White
)

/**
 * The wallpaper-derived scheme, where the platform offers one (Android 12+). Returns null when the
 * target has no dynamic color, so the theme falls back to the bundled schemes.
 */
@Composable
expect fun dynamicColorScheme(darkTheme: Boolean): ColorScheme?

@Composable
fun TregzTheme(
    // Tremenz ships one dark brand identity — every surface is dark by design — so the bundled dark
    // scheme is the default on both targets rather than tracking the system setting.
    darkTheme: Boolean = true,
    // Wallpaper-derived color pulls Android away from that shared identity, so it stays opt-in.
    dynamicColor: Boolean = false,
    content: @Composable () -> Unit
) {
    val dynamic = if (dynamicColor) dynamicColorScheme(darkTheme) else null
    val colorScheme = dynamic
        ?: if (darkTheme) BrandDarkScheme else BrandLightScheme

    MaterialTheme(
        colorScheme = colorScheme,
        typography = tremenzTypography(),
        content = content
    )
}
