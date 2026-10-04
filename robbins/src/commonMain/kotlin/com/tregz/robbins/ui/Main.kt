package com.tregz.robbins.ui

import androidx.compose.foundation.Image
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.width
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
    Column(modifier = Modifier.fillMaxSize(),
        horizontalAlignment = Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.Center) {

        Spacer(modifier = Modifier.weight(1f))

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

        Spacer(modifier = Modifier.weight(3f))
    }
}