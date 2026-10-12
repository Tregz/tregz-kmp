package com.tregz.quiz.compose.ui.component

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.safeContentPadding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import com.tregz.design.theme.TregzShapes
import com.tregz.quiz.compose.ui.quizColorScheme

@Composable
fun Container(content: @Composable () -> Unit) {
    MaterialTheme(colorScheme = quizColorScheme(), shapes = TregzShapes) {
        Surface(
            color = MaterialTheme.colorScheme.surfaceContainerLow,
            modifier = Modifier.fillMaxSize()
        ) {
            Scale {
                val progress = rememberGoldProgress()
                Column(
                    modifier = Modifier
                        .goldBackdrop { progress.value }
                        .safeContentPadding()
                        .verticalScroll(rememberScrollState()),
                    horizontalAlignment = Alignment.CenterHorizontally,
                    verticalArrangement = Arrangement.Center
                ) {
                    Spacer(modifier = Modifier.height(24.dp))
                    Toolbar()
                    Spacer(modifier = Modifier.height(4.dp))
                    content()
                }
            }
        }
    }
}