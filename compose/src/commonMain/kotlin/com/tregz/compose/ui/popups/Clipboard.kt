package com.tregz.compose.ui.popups

import androidx.compose.material3.AlertDialog
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.ui.platform.LocalClipboardManager
import androidx.compose.ui.text.AnnotatedString
import com.tregz.reusable.er.Strings

@Composable
fun Clipboard(message: String, strings: () -> Strings, onDismiss: () -> Unit) {
    val clipboard = LocalClipboardManager.current
//  val clipboard = LocalClipboard.current
    AlertDialog(
        onDismissRequest = onDismiss,
        title = { Text(text = strings().btShareText) },
        text = { Text(message) },
        confirmButton = {
            TextButton(onClick = {
                clipboard.setText(AnnotatedString(message))
            //  clipboard.setClipEntry(clipEntryOf("Texte à copier"))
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