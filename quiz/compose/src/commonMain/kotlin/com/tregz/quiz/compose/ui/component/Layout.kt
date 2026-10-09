package com.tregz.quiz.compose.ui.component

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.layout.wrapContentHeight
import androidx.compose.foundation.layout.wrapContentWidth
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.tooling.preview.Preview
import androidx.compose.ui.unit.dp

@Composable
fun Layout(
    header: @Composable () -> Unit,
    content: @Composable () -> Unit,
    action: @Composable () -> Unit,
    footer: @Composable () -> Unit) {
    Column(
        horizontalAlignment = Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.Center,
        modifier = Modifier.wrapContentHeight()
    ) {
        Box(modifier = Modifier.heightIn(min = 82.dp), contentAlignment = Alignment.Center) { header() }
        Box(modifier = Modifier.heightIn(min = 148.dp), contentAlignment = Alignment.Center) { content() }
        Box(modifier = Modifier.heightIn(min = 82.dp), contentAlignment = Alignment.Center) { action() }
        Box(modifier = Modifier.heightIn(min = 24.dp), contentAlignment = Alignment.Center) { footer() }
    }
}

@Composable
@Preview
fun Layout() {
    Container {
        Layout({
            Text("Header",
                textAlign = TextAlign.Center,
                fontWeight = FontWeight.Bold,
                modifier = Modifier.padding(end = 72.dp, start = 72.dp))
        }, {
            Column(modifier = Modifier.wrapContentWidth()) {
                Box(modifier = Modifier.weight(1f), contentAlignment = Alignment.Center) {
                    Text("Line1")
                }
                Box(modifier = Modifier.weight(1f), contentAlignment = Alignment.Center) {
                    Text("Line2")
                }
                Box(modifier = Modifier.weight(1f), contentAlignment = Alignment.Center) {
                    Text("Line3")
                }
                Box(modifier = Modifier.weight(1f), contentAlignment = Alignment.Center) {
                    Text("Line4")
                }
            }
        }, {
                OutlinedTextField(
                    modifier = Modifier.width(240.dp),
                    value = "Edit jg",
                    onValueChange = {},
                    label = { Text("Label") },
                    placeholder = { Text("Placeholder") },
                    isError = true,
                    supportingText = { Text("Error") },
                    singleLine = true)
            }, {
                Text("Footer")
        })
    }
}