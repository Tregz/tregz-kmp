package com.tregz.app.di

import com.tregz.reusable.di.console
import dev.gitlive.firebase.Firebase
import dev.gitlive.firebase.crashlytics.crashlytics

class LoggingIOS : Logging {

    override fun log(file: String?, function: String, message: String?) {
        try {
            Firebase.crashlytics.log("$file|$function|${message ?: "Undefined"}")
            console.log(file, function, message)
        } catch (ex: Exception) {
            // Firebase may not be initialized
            console.log(file, function,"${message ?: "Undefined"}|${ex.message}")
        }
    }
}

actual val logging: Logging = LoggingIOS()