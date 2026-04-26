package com.tregz.compose.ui

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.retain.retain
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalClipboard
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.tooling.preview.Preview
import androidx.compose.ui.unit.dp
import com.tregz.compose.ai.Intelligence
import com.tregz.compose.ai.IntelligencePreview
import com.tregz.compose.ai.Resources
import com.tregz.compose.di.toClipEntry
import com.tregz.compose.io.cloud.Backend
import com.tregz.compose.io.cloud.BackendPreview
import com.tregz.compose.io.Initializer
import kotlinx.coroutines.launch

@Composable
fun Embedded(subject: String, backend: Backend, intelligence: Intelligence) {
    val resources = retain { Resources(backend, intelligence) }
    val scope = rememberCoroutineScope()
    val strings by resources.strings.collectAsState()
    Theme {
        Column(
            modifier = Modifier.fillMaxSize().verticalScroll(rememberScrollState()),
            horizontalAlignment = Alignment.CenterHorizontally,
            verticalArrangement = Arrangement.Center
        ) {
            Text(strings.txEmbedded, textAlign = TextAlign.Center,
                modifier = Modifier.padding(horizontal = 28.dp))
            val clipboard = LocalClipboard.current
            val quiz = if (subject == Initializer.DEFAULT) "" else "/?quiz=$subject"
            val message = "tregz.com$quiz"
            Spacer(modifier = Modifier.height(14.dp))
            Text(message, fontWeight = FontWeight.Bold)
            TextButton(onClick = {
                scope.launch { clipboard.setClipEntry("https://$message".toClipEntry()) }
            }) {
                Text(strings.btCopy)
            }
        }
    }
}

@Composable
@Preview
fun EmbeddedPreview() {
    Embedded(Initializer.DEFAULT, BackendPreview(), IntelligencePreview())
}