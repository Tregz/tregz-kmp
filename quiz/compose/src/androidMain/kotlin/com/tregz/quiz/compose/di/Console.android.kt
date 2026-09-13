package com.tregz.quiz.compose.di

import android.util.Log

class ConsoleAndroid : Console {
    override fun log(file: String?, function: String, message: String?) {
        try {
            //Firebase.crashlytics.log("$file|$function|${message ?: "Undefined"}")
            Log.d(file, "$function|${message ?: "Undefined"}")
        } catch (ex: Exception) {
            // Firebase not initialized (e.g. in Compose Preview)
            Log.e(file,"$function|${message ?: "Undefined"}|${ex.message}")
        }
    }
}

actual val console: Console = ConsoleAndroid()
