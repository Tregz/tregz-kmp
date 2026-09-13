package com.tregz.quiz.compose.di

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
    val userAgent = window.navigator.userAgent
    val isMessenger = userAgent.contains("FBAN/Messenger", ignoreCase = true) ||
            userAgent.contains("FBAV/", ignoreCase = true)
    
    // In Messenger, the native share sheet is frequently blocked.
    // If the text is a URL, it's more reliable to use our escaped openInBrowser.
    if (isMessenger && text.startsWith("http")) {
        openInBrowser(text, context)
        return
    }

    if (js("typeof navigator.share !== 'undefined'") as Boolean) {
        js("navigator.share({ text: text }).catch(function() {})")
    }
}

actual fun openInBrowser(url: String, context: Any?) {
    val userAgent = window.navigator.userAgent
    val isMessenger = userAgent.contains("FBAN/Messenger", ignoreCase = true) ||
            userAgent.contains("FBAV/", ignoreCase = true)

    if (isMessenger) {
        val pureUrl = url.removePrefix("https://").removePrefix("http://")
        if (userAgent.contains("Android", ignoreCase = true)) {
            // Android 2025: Escape modern Messenger WebView on high-end devices like Pixel.
            // Targeting Chrome directly is the most robust way to force the system "Open In" behavior.
            val encodedUrl = js("encodeURIComponent(url)")
            val intent = "intent://$pureUrl#Intent;scheme=https;action=android.intent.action.VIEW;package=com.android.chrome;S.browser_fallback_url=$encodedUrl;end;"
            
            // Using a temporary <a> element and simulating a click is more likely to bypass
            // navigation restrictions in restricted WebViews than setting window.location directly.
            val a = window.document.createElement("a")
            a.asDynamic().href = intent
            window.document.body?.appendChild(a)
            a.asDynamic().click()
            window.document.body?.removeChild(a)
            
            // Fallback for devices without Chrome or where the specific intent is blocked.
            window.setTimeout({
                window.location.href = "intent://$pureUrl#Intent;scheme=https;action=android.intent.action.VIEW;end;"
            }, 500)
            return
        } else if (userAgent.contains("iPhone") || userAgent.contains("iPad") || userAgent.contains("iPod")) {
            // iOS: Try multiple schemes to trigger external browser
            window.location.href = "x-safari-https://$pureUrl"
            window.setTimeout({ window.location.href = "googlechromes://$pureUrl" }, 500)
            window.setTimeout({ window.open(url, "_blank") }, 1000)
            return
        }
    }
    window.open(url, "_blank")
}