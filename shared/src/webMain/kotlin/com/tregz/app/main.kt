package com.tregz.app

import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.ExperimentalComposeUiApi
import androidx.compose.ui.window.ComposeViewport
import com.tregz.app.di.Config
import com.tregz.app.di.IntelligenceShared
import com.tregz.app.io.cloud.Cloud
import com.tregz.app.io.Window
import com.tregz.app.ui.App
import com.tregz.compose.ui.Embedded
import com.tregz.compose.io.Initializer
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
    config.apiKey = Config.Web.API_KEY
    config.authDomain = Config.Web.AUTH_DOMAIN
    config.projectId = Config.Web.PROJECT_ID
    config.storageBucket = Config.Web.STORAGE_BUCKET
    config.messagingSenderId = Config.Web.MESSAGING_SENDER_ID
    config.appId = Config.Web.APP_ID
    config.measurementId = Config.Web.MEASUREMENT_ID
    FirebaseApp.initializeApp(config)

    var subject: String = Initializer.DEFAULT
    URLSearchParams(window.location.search).get("quiz")?.let {
        if (it.isNotEmpty()) subject = it
    }
    
    ComposeViewport {
        var isEmbedded by remember { mutableStateOf(Window.isEmbedded()) }
        if (isEmbedded)
            Embedded(subject, Cloud, IntelligenceShared()) { isEmbedded = false }
        else
            App(subject)
    }
}