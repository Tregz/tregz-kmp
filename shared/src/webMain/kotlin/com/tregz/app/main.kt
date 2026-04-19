package com.tregz.app

import androidx.compose.ui.ExperimentalComposeUiApi
import androidx.compose.ui.window.ComposeViewport
import com.tregz.app.ai.Subjects
import com.tregz.compose.di.Runtime
import com.tregz.app.ui.App
import kotlinx.browser.window
import org.w3c.dom.url.URLSearchParams

@JsModule("firebase/app")
@JsNonModule
external object FirebaseApp {
    val initializeApp: (config: dynamic) -> dynamic
}

@OptIn(ExperimentalComposeUiApi::class)
fun main() {
    FirebaseApp.initializeApp(js("""{
        apiKey: process.env['${Runtime.FIREBASE_API_KEY}'],
        authDomain: "tregz-web.firebaseapp.com",
        projectId: "tregz-web",
        storageBucket: "tregz-web.appspot.com",
        messagingSenderId: "601275890536",
        appId: "1:601275890536:web:60764bf061be93fd15b4dd"
    }"""))

    URLSearchParams(window.location.search).get("quiz")?.let {
        if (it.isNotEmpty()) Subjects.initial = it
    }

    ComposeViewport {
        App()
    }
}