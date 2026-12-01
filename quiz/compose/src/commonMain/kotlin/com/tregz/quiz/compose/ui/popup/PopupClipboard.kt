package com.tregz.quiz.compose.ui.popup

import androidx.compose.material3.AlertDialog
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.ui.platform.LocalClipboard
import androidx.compose.ui.tooling.preview.Preview
import com.tregz.quiz.compose.ai.Strings
import com.tregz.quiz.compose.di.console
import com.tregz.quiz.compose.di.runtime
import com.tregz.quiz.compose.di.share
import com.tregz.quiz.compose.di.toClipEntry
import kotlinx.coroutines.CancellationException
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
                try {
                    share(url, context)
                } catch (ex: Exception) {
                    console.log("PopupClipboard", "share", ex.message)
                }
                scope.launch {
                    try {
                        // Clipboard support varies (e.g. no ClipboardItem in some browsers).
                        clipboard.setClipEntry(url.toClipEntry())
                    } catch (ex: CancellationException) {
                        throw ex
                    } catch (ex: Throwable) {
                        console.log("PopupClipboard", "copy", ex.message)
                    }
                }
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
