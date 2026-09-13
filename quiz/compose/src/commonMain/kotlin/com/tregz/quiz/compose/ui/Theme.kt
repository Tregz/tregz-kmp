package com.tregz.quiz.compose.ui

import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.safeContentPadding
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.paint
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.layout.ContentScale
import org.jetbrains.compose.resources.painterResource
import tregz.quiz.compose.generated.resources.Res
import tregz.quiz.compose.generated.resources.bg_launcher_gold

@Composable
fun Theme(content: @Composable () -> Unit) {
    MaterialTheme(
        colorScheme = MaterialTheme.colorScheme.copy(
            primaryContainer = Color(0xFFECECEC),
            onSurfaceVariant = Color(0xFF916A17),
            onPrimaryContainer = Color(0xFF492D0B),
            primary = Color(0xFF214463)
        )
    ) {
        Surface(
            color = MaterialTheme.colorScheme.primaryContainer,
            modifier = Modifier.fillMaxSize()
        ) {
            Box(
                modifier = Modifier.paint(
                    painter = painterResource(resource = Res.drawable.bg_launcher_gold),
                    contentScale = ContentScale.Crop
                ).safeContentPadding()
            ) {
                content()
            }
        }
    }
}