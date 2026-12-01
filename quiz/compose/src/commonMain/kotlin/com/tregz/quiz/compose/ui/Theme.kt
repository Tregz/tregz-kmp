package com.tregz.quiz.compose.ui

import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.safeContentPadding
import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.material3.ColorScheme
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import com.tregz.design.theme.ThemeBrand
import com.tregz.design.theme.ThemeColor
import com.tregz.design.theme.TregzShapes
import com.tregz.quiz.compose.ui.component.Scale
import com.tregz.quiz.compose.ui.component.goldBackdrop
import com.tregz.quiz.compose.ui.component.rememberGoldProgress

private val QuizBrand = ThemeBrand(
    primary = Color(0xFF214463),
    onPrimary = Color.White,
    primaryContainer = Color(0xFFECECEC),
    onPrimaryContainer = Color(0xFF492D0B),
    tertiary = Color(0xFF7A5710),
    onTertiary = Color.White,
    tertiaryContainer = Color(0xFFFFDEA3),
    onTertiaryContainer = Color(0xFF2B1A05),
    surface = Color(0xFFF6F4EF),
    onSurface = Color(0xFF1D1B16),
    onSurfaceVariant = Color(0xFF7A5710)
)

/** The Quiz brand as a full light or dark scheme. */
@Composable
fun quizColorScheme(darkTheme: Boolean = isSystemInDarkTheme()): ColorScheme =
    if (darkTheme) ThemeColor.dark(QuizBrand) else ThemeColor.light(QuizBrand)

@Composable
fun Theme(content: @Composable () -> Unit) {
    MaterialTheme(colorScheme = quizColorScheme(), shapes = TregzShapes) {
        Surface(
            color = MaterialTheme.colorScheme.surfaceContainerLow,
            modifier = Modifier.fillMaxSize()
        ) {
            Scale {
                val progress = rememberGoldProgress()
                Box(
                    modifier = Modifier.goldBackdrop { progress.value }.safeContentPadding()
                ) {
                    content()
                }
            }
        }
    }
}