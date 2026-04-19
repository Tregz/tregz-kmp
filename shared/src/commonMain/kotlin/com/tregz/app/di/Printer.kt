package com.tregz.app.di

import com.tregz.reusable.di.console

object Printer {
    fun log(file: String?, function: String, message: String?) {
        try {
            // TODO if is not preview
            // TODO Firebase.crashlytics.log("$file|$function|${message ?: "Undefined"}")
            console.log(file, function, message)
        } catch (ex: Exception) {
            // Firebase not initialized (e.g. in Compose Preview)
            console.log(file, function,"${message ?: "Undefined"}|${ex.message}")
        }
    }
}