package com.tregz.quiz.compose.ui.popup

import androidx.compose.material3.AlertDialog
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import com.tregz.quiz.compose.ai.Strings

@Composable
fun PopupFailure(message: String, strings: () -> Strings, onDismiss: () -> Unit) {
    AlertDialog(
        onDismissRequest = onDismiss,
        title = { Text(text = strings().txErrorTitle) },
        text = { Text(message) },
        confirmButton = {
            TextButton(onClick = {
                onDismiss()
            }) {
                Text(strings().btOkay)
            }
        }
    )
}