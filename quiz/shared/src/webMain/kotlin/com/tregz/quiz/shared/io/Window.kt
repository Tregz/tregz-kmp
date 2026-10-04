package com.tregz.quiz.shared.io

import kotlinx.browser.window

object Window {
    private val inAppStrings = listOf(
        "FBAN", "FBAV",      // Facebook App
        "Instagram",         // Instagram
        "Messenger",         // Messenger
        "WhatsApp",          // WhatsApp
        "Twitter",           // Twitter
        "LinkedInApp",       // LinkedIn
        "Snapchat",          // Snapchat
        "Threads"            // Threads
    )

    fun isEmbedded(): Boolean {
        val ua = window.navigator.userAgent
        // Link-preview crawlers such as Twitterbot contain these tokens but are not in-app browsers.
        if (ua.contains("bot", ignoreCase = true)) return false
        return inAppStrings.any { ua.contains(it, ignoreCase = true) }
    }
}
