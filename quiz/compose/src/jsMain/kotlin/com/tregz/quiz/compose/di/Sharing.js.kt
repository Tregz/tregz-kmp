package com.tregz.quiz.compose.di

import androidx.compose.ui.ExperimentalComposeUiApi
import androidx.compose.ui.platform.ClipEntry
import androidx.compose.ui.platform.ClipboardItem
import kotlinx.browser.window

@OptIn(ExperimentalComposeUiApi::class)
actual fun String.toClipEntry() =
    ClipEntry(createClipboardItemWithPlainText(this))

@OptIn(ExperimentalComposeUiApi::class)
private fun createClipboardItemWithPlainText(text: String): Array<ClipboardItem> {
    // ClipboardItem is missing in some browsers and in-app WebViews.
    check(js("typeof ClipboardItem !== 'undefined'") as Boolean) { "Clipboard is not supported" }
    return js("[new ClipboardItem({'text/plain': new Blob([text], { type: 'text/plain' })})]")
}

/** True when the page is no longer in front, i.e. an earlier navigation attempt already worked. */
private fun isPageHidden(): Boolean = window.document.asDynamic().hidden == true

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
        try {
            js("navigator.share({ text: text }).catch(function() {})")
        } catch (ex: Throwable) {
            // The caller still copies the text to the clipboard.
        }
    }
}

actual fun openInBrowser(url: String, context: Any?) {
    val userAgent = window.navigator.userAgent
    val isMessenger = userAgent.contains("FBAN/Messenger", ignoreCase = true) ||
            userAgent.contains("FBAV/", ignoreCase = true)

    if (isMessenger) {
        // ';' and '#' would end the intent URI early, so they must not come through raw.
        val pureUrl = url.removePrefix("https://").removePrefix("http://")
            .replace(";", "%3B").replace("#", "%23")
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
                if (!isPageHidden()) {
                    window.location.href = "intent://$pureUrl#Intent;scheme=https;action=android.intent.action.VIEW;end;"
                }
            }, 500)
            return
        } else if (userAgent.contains("iPhone") || userAgent.contains("iPad") || userAgent.contains("iPod")) {
            // iOS: Try multiple schemes to trigger external browser
            window.location.href = "x-safari-https://$pureUrl"
            // Each fallback only fires if the previous scheme did not take the user out of the page.
            window.setTimeout({
                if (!isPageHidden()) window.location.href = "googlechromes://$pureUrl"
            }, 500)
            window.setTimeout({
                if (!isPageHidden()) window.open(url, "_blank")
            }, 1000)
            return
        }
    }
    window.open(url, "_blank")
}