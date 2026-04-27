package com.tregz.compose.di

import androidx.compose.ui.ExperimentalComposeUiApi
import androidx.compose.ui.platform.ClipEntry
import androidx.compose.ui.platform.ClipboardItem
import kotlinx.browser.window

@OptIn(ExperimentalComposeUiApi::class)
actual fun String.toClipEntry() =
    ClipEntry(createClipboardItemWithPlainText(this))

@OptIn(ExperimentalComposeUiApi::class)
private fun createClipboardItemWithPlainText(text: String): Array<ClipboardItem> =
    js("[new ClipboardItem({'text/plain': new Blob([text], { type: 'text/plain' })})]")

actual fun share(text: String, context: Any?) {
    val navigator = window.navigator
    val isShareSupported = js("typeof navigator.share !== 'undefined'") as Boolean
    if (isShareSupported) {
        js("navigator.share({ text: text }).catch(function() {})")
    } else {
        openInBrowser(text, context)
    }
}

actual fun openInBrowser(url: String, context: Any?) {
    val userAgent = window.navigator.userAgent
    val isMessenger = userAgent.contains("FBAN/Messenger", ignoreCase = true) ||
            userAgent.contains("FBAV/", ignoreCase = true)

    if (isMessenger) {
        val pureUrl = url.removePrefix("https://").removePrefix("http://")
        if (userAgent.contains("Android", ignoreCase = true)) {
            // Android: Use the intent:// scheme to escape the Messenger WebView
            window.location.href = "intent://$pureUrl#Intent;scheme=https;action=android.intent.action.VIEW;end;"
            return
        } else if (userAgent.contains("iPhone") || userAgent.contains("iPad") || userAgent.contains("iPod")) {
            // iOS: Try multiple schemes to trigger external browser
            // Attempt 1: x-safari-https
            window.location.href = "x-safari-https://$pureUrl"
            
            // Attempt 2: googlechromes (Chrome)
            window.setTimeout({
                window.location.href = "googlechromes://$pureUrl"
            }, 500)

            // Final fallback to window.open
            window.setTimeout({ window.open(url, "_blank") }, 1000)
            return
        }
    }
    window.open(url, "_blank")
}