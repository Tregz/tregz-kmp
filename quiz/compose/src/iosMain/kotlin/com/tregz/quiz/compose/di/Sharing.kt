package com.tregz.quiz.compose.di

import androidx.compose.ui.ExperimentalComposeUiApi
import androidx.compose.ui.platform.ClipEntry
import platform.Foundation.NSURL
import platform.UIKit.UIActivityViewController
import platform.UIKit.UIApplication

@OptIn(ExperimentalComposeUiApi::class)
actual fun String.toClipEntry() =
    ClipEntry.withPlainText(this)

actual fun share(text: String, context: Any?) {
    // Basic implementation for iOS
    val activityController = UIActivityViewController(listOf(text), null)
    // Needs a way to present it, usually requires a root view controller
}

actual fun openInBrowser(url: String, context: Any?) {
    NSURL.URLWithString(url)?.let {
        UIApplication.sharedApplication.openURL(it)
    }
}