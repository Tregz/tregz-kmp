package com.tregz.quiz.shared

import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.ExperimentalComposeUiApi
import androidx.compose.ui.window.ComposeViewport
import com.tregz.quiz.shared.di.Config
import com.tregz.quiz.shared.di.IntelligenceShared
import com.tregz.quiz.shared.di.logging
import com.tregz.quiz.shared.io.cloud.Cloud
import com.tregz.quiz.shared.io.Window
import com.tregz.quiz.shared.ui.App
import com.tregz.quiz.compose.ui.Embedded
import com.tregz.quiz.compose.io.Initializer
import kotlinx.browser.window
import org.w3c.dom.url.URLSearchParams

private const val MAX_SUBJECT_LENGTH = 64

private fun Char.isUnsafe(): Boolean =
    isISOControl() || when (category) {
        CharCategory.FORMAT,
        CharCategory.LINE_SEPARATOR,
        CharCategory.PARAGRAPH_SEPARATOR,
        CharCategory.PRIVATE_USE,
        CharCategory.UNASSIGNED -> true
        CharCategory.SPACE_SEPARATOR -> this != ' '
        else -> false
    }

@JsModule("firebase/app")
@JsNonModule
external object FirebaseApp {
    val initializeApp: (config: dynamic) -> dynamic
}

@OptIn(ExperimentalComposeUiApi::class)
fun main() {
    val config = js("{}")
    config.apiKey = Config.Web.API_KEY
    config.authDomain = Config.Web.AUTH_DOMAIN
    config.projectId = Config.Web.PROJECT_ID
    config.storageBucket = Config.Web.STORAGE_BUCKET
    config.messagingSenderId = Config.Web.MESSAGING_SENDER_ID
    config.appId = Config.Web.APP_ID
    config.measurementId = Config.Web.MEASUREMENT_ID
    try {
        FirebaseApp.initializeApp(config)
    } catch (ex: Throwable) {
        // Already initialized (hot reload) or blocked: the app still renders, cloud calls report their own errors.
        logging.debug("main", "main", "Firebase init failed: ${ex.message}")
    }

    var subject: String = Initializer.DEFAULT
    URLSearchParams(window.location.search).get("quiz")?.let {
        // The subject reaches Firestore keys and the AI prompt, so cap it and reject control,
        // format (bidi, zero-width) and exotic separator characters. No common NFKC API exists here.
        val candidate = it.trim()
        if (candidate.isNotEmpty() && candidate.length <= MAX_SUBJECT_LENGTH && candidate.none { ch -> ch.isUnsafe() }) {
            subject = candidate
        }
    }
    
    ComposeViewport {
        var isEmbedded by remember { mutableStateOf(Window.isEmbedded()) }
        if (isEmbedded)
            Embedded(subject, Cloud, IntelligenceShared()) { isEmbedded = false }
        else
            App(subject)
    }
}