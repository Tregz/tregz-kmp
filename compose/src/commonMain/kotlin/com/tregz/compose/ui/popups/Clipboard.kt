package com.tregz.compose.ui.popups

import androidx.compose.material3.AlertDialog
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.ui.platform.LocalClipboard
import com.tregz.compose.ai.Strings
import com.tregz.compose.di.toClipEntry
import kotlinx.coroutines.launch

@Composable
fun Clipboard(message: String, strings: () -> Strings, onDismiss: () -> Unit) {
    val clipboard = LocalClipboard.current
    val scope = rememberCoroutineScope()
    AlertDialog(
        onDismissRequest = onDismiss,
        title = { Text(text = strings().btShareText) },
        text = { Text(message) },
        confirmButton = {
            TextButton(onClick = {
                scope.launch { clipboard.setClipEntry(message.toClipEntry()) }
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