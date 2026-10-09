package com.tregz.quiz.compose.ui

import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.safeContentPadding
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import com.tregz.quiz.compose.ui.component.Scale
import com.tregz.quiz.compose.ui.component.goldBackdrop
import com.tregz.quiz.compose.ui.component.rememberGoldProgress

@Composable
fun Theme(content: @Composable () -> Unit) {
    MaterialTheme(
        colorScheme = MaterialTheme.colorScheme.copy(
            primaryContainer = Color(0xFFECECEC),
            onSurfaceVariant = Color(0xFF7A5710),
            onPrimaryContainer = Color(0xFF492D0B),
            primary = Color(0xFF214463)
        )
    ) {
        Surface(
            color = MaterialTheme.colorScheme.primaryContainer,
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