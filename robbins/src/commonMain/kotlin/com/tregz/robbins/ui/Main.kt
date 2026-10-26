package com.tregz.robbins.ui

import androidx.compose.foundation.Image
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.Button
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import com.tregz.robbins.Screen
import org.jetbrains.compose.resources.painterResource
import tregz.robbins.generated.resources.Res
import tregz.robbins.generated.resources.ic_branding

@Composable
fun Main(onNavigate: (Screen) -> Unit) {
    // Scrollable so landscape phones and large fonts never clip; weights are not allowed inside a
    // vertical scroll, so the column is at least as tall as the screen and centres its content.
    BoxWithConstraints(modifier = Modifier.fillMaxSize()) {
    Column(modifier = Modifier
            .fillMaxWidth()
            .heightIn(min = maxHeight)
            .verticalScroll(rememberScrollState())
            .padding(vertical = 16.dp),
        horizontalAlignment = Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.Center) {

        Image(
            painter = painterResource(Res.drawable.ic_branding),
            contentDescription = "Robbins logo",
            modifier = Modifier.width(200.dp)
        )
        Spacer(modifier = Modifier.height(8.dp))

        Text("Jerome Robbins",
            textAlign = TextAlign.Center,
            fontWeight = FontWeight.Bold)

        Text("Mobile Developer",
            textAlign = TextAlign.Center)

        Spacer(modifier = Modifier.height(4.dp))

        Button(
            onClick = {
                onNavigate(Screen.Jerome)
            },
            modifier = Modifier.semantics { contentDescription = "Jerome Robbins' website" },
            content = { Text("Website") })

        Spacer(modifier = Modifier.height(32.dp))

        Text("Terrence Robbins",
            textAlign = TextAlign.Center,
            fontWeight = FontWeight.Bold)

        Text("Leather carver",
            textAlign = TextAlign.Center)
        Spacer(modifier = Modifier.height(4.dp))

        Button(
            onClick = {
                onNavigate(Screen.Terrence)
            },
            modifier = Modifier.semantics { contentDescription = "Terrence Robbins' website" },
            content = { Text("Website") })

        Spacer(modifier = Modifier.height(48.dp))
    }
    }
}