package com.tregz.quiz.shared.io

import kotlinx.browser.window

object Window {
    fun isEmbedded(): Boolean {    val ua = window.navigator.userAgent
        val inAppStrings = listOf(
            "FBAN", "FBAV",      // Facebook App
            "Instagram",         // Instagram
            "Messenger",         // Messenger
            "WhatsApp",          // WhatsApp
            "Twitter",           // Twitter
            "LinkedInApp",       // LinkedIn
            "Snapchat",          // Snapchat
            "Threads"            // Threads
        )

        return inAppStrings.any { ua.contains(it, ignoreCase = true) }
    }
}