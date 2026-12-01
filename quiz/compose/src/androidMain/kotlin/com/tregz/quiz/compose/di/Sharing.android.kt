package com.tregz.quiz.compose.di

import android.content.ActivityNotFoundException
import android.content.ClipData
import android.content.Context
import android.content.Intent
import android.net.Uri
import androidx.compose.ui.platform.toClipEntry

actual fun String.toClipEntry() =
    ClipData.newPlainText(this, this).toClipEntry()

actual fun share(text: String, context: Any?) {
    (context as? Context)?.let {
        val intent = Intent(Intent.ACTION_SEND).apply {
            type = "text/plain"
            putExtra(Intent.EXTRA_TEXT, text)
        }
        try {
            it.startActivity(Intent.createChooser(intent, null))
        } catch (ex: ActivityNotFoundException) {
            // No app can handle the share.
        }
    }
}

actual fun openInBrowser(url: String, context: Any?) {
    (context as? Context)?.let {
        val intent = Intent(Intent.ACTION_VIEW, Uri.parse(url)).apply {
            addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
        }
        try {
            it.startActivity(intent)
        } catch (ex: ActivityNotFoundException) {
            // No browser installed.
        }
    }
}