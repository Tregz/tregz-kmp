package com.tregz.quiz.shared.di

import com.tregz.quiz.compose.di.console
import dev.gitlive.firebase.Firebase
import dev.gitlive.firebase.crashlytics.crashlytics

class LoggingIOS : Logging {

    override fun debug(file: String?, function: String, message: String?) {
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