package com.tregz.tremenz.ui.display

import android.widget.Toast
import androidx.compose.runtime.Composable
import androidx.compose.runtime.remember
import androidx.compose.ui.platform.LocalContext

@Composable
actual fun rememberToast(): (String) -> Unit {
    val context = LocalContext.current.applicationContext
    return remember(context) {
        var current: Toast? = null
        { message ->
            current?.cancel()
            current = Toast.makeText(context, message, Toast.LENGTH_SHORT).also { it.show() }
        }
    }
}
