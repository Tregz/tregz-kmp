package com.tregz.design.theme

import androidx.compose.material3.ColorScheme
import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Immutable
import androidx.compose.ui.graphics.Color

/** Brand inputs a module supplies; [ThemeColor] fills in every remaining role. */
@Immutable
class ThemeBrand(
    val primary: Color,
    val onPrimary: Color,
    val primaryContainer: Color,
    val onPrimaryContainer: Color,
    val tertiary: Color,
    val onTertiary: Color,
    val tertiaryContainer: Color,
    val onTertiaryContainer: Color,
    val surface: Color,
    val onSurface: Color,
    val onSurfaceVariant: Color
)

/** Roles Material 3 has no slot for. */
@Immutable
class ThemeExtra(
    val success: Color,
    val onSuccess: Color,
    val successContainer: Color,
    val onSuccessContainer: Color
)

/** Builds complete light and dark schemes, including the `surfaceContainer*` ladder, from a brand. */
object ThemeColor {

    fun light(brand: ThemeBrand): ColorScheme = lightColorScheme(
        primary = brand.primary,
        onPrimary = brand.onPrimary,
        primaryContainer = brand.primaryContainer,
        onPrimaryContainer = brand.onPrimaryContainer,
        secondary = brand.onSurfaceVariant,
        onSecondary = Color.White,
        secondaryContainer = brand.primaryContainer,
        onSecondaryContainer = brand.onPrimaryContainer,
        tertiary = brand.tertiary,
        onTertiary = brand.onTertiary,
        tertiaryContainer = brand.tertiaryContainer,
        onTertiaryContainer = brand.onTertiaryContainer,
        background = brand.surface,
        onBackground = brand.onSurface,
        surface = brand.surface,
        onSurface = brand.onSurface,
        surfaceVariant = brand.primaryContainer,
        onSurfaceVariant = brand.onSurfaceVariant,
        surfaceContainerLowest = Color.White,
        surfaceContainerLow = brand.surface.shade(Color.Black, 0.03f),
        surfaceContainer = brand.surface.shade(Color.Black, 0.06f),
        surfaceContainerHigh = brand.surface.shade(Color.Black, 0.09f),
        surfaceContainerHighest = brand.surface.shade(Color.Black, 0.12f),
        outline = brand.onSurfaceVariant,
        outlineVariant = brand.onSurfaceVariant.copy(alpha = 0.4f)
    )

    fun dark(brand: ThemeBrand): ColorScheme = darkColorScheme(
        primary = brand.primaryContainer,
        onPrimary = brand.onPrimaryContainer,
        primaryContainer = brand.primary,
        onPrimaryContainer = brand.onPrimary,
        secondary = brand.tertiaryContainer,
        onSecondary = brand.onTertiaryContainer,
        tertiary = brand.tertiaryContainer,
        onTertiary = brand.onTertiaryContainer,
        tertiaryContainer = brand.tertiary,
        onTertiaryContainer = brand.onTertiary,
        background = DarkSurface,
        onBackground = DarkOnSurface,
        surface = DarkSurface,
        onSurface = DarkOnSurface,
        surfaceVariant = DarkSurface.shade(Color.White, 0.12f),
        onSurfaceVariant = DarkOnSurface.copy(alpha = 0.75f),
        surfaceContainerLowest = DarkSurface.shade(Color.Black, 0.3f),
        surfaceContainerLow = DarkSurface.shade(Color.White, 0.03f),
        surfaceContainer = DarkSurface.shade(Color.White, 0.06f),
        surfaceContainerHigh = DarkSurface.shade(Color.White, 0.09f),
        surfaceContainerHighest = DarkSurface.shade(Color.White, 0.12f),
        outline = DarkOnSurface.copy(alpha = 0.55f),
        outlineVariant = DarkOnSurface.copy(alpha = 0.25f)
    )

    val lightExtra = ThemeExtra(
        success = Color(0xFF1B6B3A),
        onSuccess = Color.White,
        successContainer = Color(0xFFB7F0C8),
        onSuccessContainer = Color(0xFF002111)
    )

    val darkExtra = ThemeExtra(
        success = Color(0xFF7BDB9B),
        onSuccess = Color(0xFF00391C),
        successContainer = Color(0xFF00522B),
        onSuccessContainer = Color(0xFFB7F0C8)
    )

    private val DarkSurface = Color(0xFF14130F)
    private val DarkOnSurface = Color(0xFFE8E2D8)

    private fun Color.shade(overlay: Color, fraction: Float): Color =
        Color(
            red = red + (overlay.red - red) * fraction,
            green = green + (overlay.green - green) * fraction,
            blue = blue + (overlay.blue - blue) * fraction,
            alpha = alpha
        )
}
