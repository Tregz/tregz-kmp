package com.tregz.app

import androidx.compose.ui.ExperimentalComposeUiApi
import androidx.compose.ui.window.ComposeViewport
import com.tregz.app.ai.Subjects
import com.tregz.app.di.Secrets
import com.tregz.app.di.secrets
import com.tregz.compose.di.Runtime
import com.tregz.app.ui.App
import com.tregz.reusable.er.Initializer
import kotlinx.browser.window
import org.w3c.dom.url.URLSearchParams

@JsModule("firebase/app")
@JsNonModule
external object FirebaseApp {
    val initializeApp: (config: dynamic) -> dynamic
}

@OptIn(ExperimentalComposeUiApi::class)
fun main() {
    val config = js("{}")
    config.apiKey = secrets.getEnv(Secrets.FIREBASE_API_KEY)
    config.authDomain = "tregz-web.firebaseapp.com"
    config.projectId = "tregz-web"
    config.storageBucket = "tregz-web.appspot.com"
    config.messagingSenderId = "601275890536"
    config.appId = "1:601275890536:web:60764bf061be93fd15b4dd"
    config.measurementId = "G-FH6TGREMEB"
    FirebaseApp.initializeApp(config)

    var subject: String = Initializer.DEFAULT
    URLSearchParams(window.location.search).get("quiz")?.let {
        if (it.isNotEmpty()) subject = it
    }

    ComposeViewport {
        App(subject)
    }
}