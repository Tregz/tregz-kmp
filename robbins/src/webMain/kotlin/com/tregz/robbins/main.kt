package com.tregz.robbins

import androidx.compose.ui.ExperimentalComposeUiApi
import androidx.compose.ui.window.ComposeViewport
import com.tregz.robbins.App
import com.tregz.robbins.Screen
import kotlinx.browser.window

@JsModule("firebase/app")
@JsNonModule
external object FirebaseApp {
    val initializeApp: (config: dynamic) -> dynamic
}

@OptIn(ExperimentalComposeUiApi::class)
fun main() {
    val config = js("{}")
    // Public client identifier, not a secret — Google publishes it in every web bundle.
    config.apiKey = "AIzaSyBnjpNFPT4NwkoI6_HpEZQrOA0JSVstZSw"
    config.authDomain = "robbins-bb140.firebaseapp.com"
    config.projectId = "robbins-bb140"
    config.storageBucket = "robbins-bb140.firebasestorage.app"
    config.messagingSenderId = "435963043053"
    config.appId = "1:435963043053:web:038affc15ce7ec861500e4"
    config.measurementId = "G-011DB34L8B"
    FirebaseApp.initializeApp(config)

    val path = window.location.pathname.lowercase()
    val initialScreen = when {
        path.contains("jerome") -> Screen.Jerome
        path.contains("terrence") -> Screen.Terrence
        else -> Screen.Main
    }

    ComposeViewport {
        App(initialScreen)
    }
}
