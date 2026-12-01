package com.tregz.quiz.compose.ui

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.Button
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.retain.retain
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.tooling.preview.Preview
import androidx.compose.ui.unit.dp
import com.tregz.quiz.compose.ai.Intelligence
import com.tregz.quiz.compose.ai.IntelligencePreview
import com.tregz.quiz.compose.ai.Resources
import com.tregz.quiz.compose.di.openInBrowser
import com.tregz.quiz.compose.di.runtime
import com.tregz.quiz.compose.io.cloud.CloudBackend
import com.tregz.quiz.compose.io.cloud.CloudBackendPreview
import com.tregz.quiz.compose.io.Initializer

@Composable
fun Embedded(
    subject: String,
    backend: CloudBackend,
    intelligence: Intelligence,
    onContinue: () -> Unit
) {
    val resources = retain { Resources(backend, intelligence) }
    val strings by resources.strings.collectAsState()
    val context = runtime.getContext()
    Theme {
        Column(
            modifier = Modifier.fillMaxSize().verticalScroll(rememberScrollState()),
            horizontalAlignment = Alignment.CenterHorizontally,
            verticalArrangement = Arrangement.Center
        ) {
            Text(strings.txEmbedded, textAlign = TextAlign.Center,
                modifier = Modifier.padding(horizontal = 28.dp))
            val quiz = if (subject == Initializer.DEFAULT) "" else "/?quiz=${subject.encodeUrlComponent()}"
            val url = "https://tregz.com$quiz"
            Spacer(modifier = Modifier.height(14.dp))
            Button(onClick = {
                openInBrowser(url, context)
            }) {
                Text(strings.btOpenInBrowser)
            }
            TextButton(onClick = onContinue) {
                Text(strings.tvContinue)
            }
        }
    }
}

@Composable
@Preview
fun EmbeddedPreview() {
    Embedded(Initializer.DEFAULT, CloudBackendPreview(), IntelligencePreview()) {}
}