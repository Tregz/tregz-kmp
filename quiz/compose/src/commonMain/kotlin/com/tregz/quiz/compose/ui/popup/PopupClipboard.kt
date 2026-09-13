package com.tregz.quiz.compose.ui.popup

import androidx.compose.material3.AlertDialog
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.ui.platform.LocalClipboard
import androidx.compose.ui.tooling.preview.Preview
import com.tregz.quiz.compose.ai.Strings
import com.tregz.quiz.compose.di.runtime
import com.tregz.quiz.compose.di.share
import com.tregz.quiz.compose.di.toClipEntry
import kotlinx.coroutines.launch

@Composable
fun PopupClipboard(url: String, strings: () -> Strings, onDismiss: () -> Unit) {
    val clipboard = LocalClipboard.current
    val scope = rememberCoroutineScope()
    val context = runtime.getContext()
    // TODO share button
    AlertDialog(
        onDismissRequest = onDismiss,
        title = { Text(text = strings().btShareText) },
        text = { Text(url) },
        confirmButton = {
            TextButton(onClick = {
                share(url, context)
                scope.launch { clipboard.setClipEntry(url.toClipEntry()) }
                onDismiss()
            }) {
                Text(strings().btCopy)
            }
        },
        dismissButton = {
            TextButton(onClick = onDismiss) {
                Text(strings().btCancel)
            }
        }
    )
}

@Preview
@Composable
fun PopupClipboard() {
    PopupClipboard("https://tregz.com", { Strings.instance }, {})
}
