package com.tregz.app

import androidx.compose.ui.ExperimentalComposeUiApi
import androidx.compose.ui.window.ComposeViewport
import com.tregz.app.ai.Subjects
import com.tregz.app.di.Secrets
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
    FirebaseApp.initializeApp(js("""{
        apiKey: process.env['${Secrets.FIREBASE_API_KEY}'],
        authDomain: "tregz-web.firebaseapp.com",
        projectId: "tregz-web",
        storageBucket: "tregz-web.appspot.com",
        messagingSenderId: "601275890536",
        appId: "1:601275890536:web:60764bf061be93fd15b4dd"
    }"""))

    var subject: String = Initializer.DEFAULT
    URLSearchParams(window.location.search).get("quiz")?.let {
        if (it.isNotEmpty()) subject = it
    }

    ComposeViewport {
        App(subject)
    }
}