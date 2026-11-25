package com.tregz.robbins

import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.ExperimentalComposeUiApi
import androidx.compose.ui.window.ComposeViewport
import kotlinx.browser.document
import kotlinx.browser.window
import org.w3c.dom.events.Event

@JsModule("firebase/app")
@JsNonModule
external object FirebaseApp {
    val initializeApp: (config: dynamic) -> dynamic
}

@OptIn(ExperimentalComposeUiApi::class)
fun main() {
    // Analytics is optional: a blocked or failing Firebase init must not stop the UI from starting.
    try {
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
    } catch (ex: Throwable) {
        console.warn("Firebase init failed", ex.message)
    }

    ComposeViewport {
        var screen by remember { mutableStateOf(screenFor(window.location.pathname)) }
        // Entries this app pushed; Back from a sub-screen pops one instead of growing the history.
        var pushed by remember { mutableIntStateOf(0) }

        // Browser back/forward changes the path without reloading the page.
        DisposableEffect(Unit) {
            val onPopState: (Event) -> Unit = {
                screen = screenFor(window.location.pathname)
                if (screen == Screen.Main) pushed = 0
            }
            window.addEventListener("popstate", onPopState)
            onDispose { window.removeEventListener("popstate", onPopState) }
        }

        // Keep the URL, title, language and canonical link in step with the visible screen.
        LaunchedEffect(screen) {
            try {
                if (screenFor(window.location.pathname) != screen) {
                    window.history.pushState(null, "", pathFor(screen))
                    pushed++
                } else if (screen == Screen.Main && window.location.pathname != "/") {
                    // Unknown path: the landing page is shown, so correct the URL to match.
                    window.history.replaceState(null, "", pathFor(screen))
                }
            } catch (ex: Throwable) {
                // History API blocked (sandboxed frame, file://): keep navigating in memory.
                console.warn("History update failed", ex.message)
            }
            document.title = titleFor(screen)
            document.documentElement?.setAttribute("lang", if (screen == Screen.Jerome) "fr" else "en")
            document.querySelector("link[rel=canonical]")?.setAttribute("href", "https://robbins.ca" + pathFor(screen))
        }

        App(screen = screen, onNavigate = { target ->
            if (target == Screen.Main && pushed > 0) {
                pushed--
                try {
                    window.history.back() // popstate then updates the screen
                } catch (_: Throwable) {
                    screen = target
                }
            } else {
                screen = target
            }
        })
    }
}

private fun screenFor(pathname: String): Screen = when (pathname.lowercase().trimEnd('/')) {
    "/jerome" -> Screen.Jerome
    "/terrence" -> Screen.Terrence
    else -> Screen.Main
}

private fun pathFor(screen: Screen): String = when (screen) {
    Screen.Jerome -> "/jerome"
    Screen.Terrence -> "/terrence"
    Screen.Main -> "/"
}

private fun titleFor(screen: Screen): String = when (screen) {
    Screen.Jerome -> "Jerome Robbins – Développeur mobile"
    Screen.Terrence -> "Terrence Robbins – Leather carver | Canadian Leathercarving Art Studio"
    Screen.Main -> "Robbins – Jerome Robbins, mobile developer, and Terrence Robbins, leather carver"
}
