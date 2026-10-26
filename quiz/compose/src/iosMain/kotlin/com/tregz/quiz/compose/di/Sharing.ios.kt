package com.tregz.quiz.compose.di

import androidx.compose.ui.ExperimentalComposeUiApi
import androidx.compose.ui.platform.ClipEntry
import platform.Foundation.NSURL
import platform.UIKit.UIActivityViewController
import platform.UIKit.UIApplication
import platform.UIKit.UIViewController
import platform.UIKit.popoverPresentationController

@OptIn(ExperimentalComposeUiApi::class)
actual fun String.toClipEntry() =
    ClipEntry.withPlainText(this)

actual fun share(text: String, context: Any?) {
    val activityController = UIActivityViewController(listOf(text), null)
    var top: UIViewController? = UIApplication.sharedApplication.keyWindow?.rootViewController
    while (true) {
        val presented = top?.presentedViewController ?: break
        top = presented
    }
    top?.let {
        // iPad presents the sheet as a popover, which needs an anchor view.
        activityController.popoverPresentationController?.sourceView = it.view
        it.presentViewController(activityController, true, null)
    }
}

actual fun openInBrowser(url: String, context: Any?) {
    NSURL.URLWithString(url)?.let {
        UIApplication.sharedApplication.openURL(it)
    }
}