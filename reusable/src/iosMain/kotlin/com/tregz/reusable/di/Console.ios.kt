package com.tregz.reusable.di

import com.tregz.reusable.di.Console
import platform.Foundation.NSLog
import platform.Foundation.NSProcessInfo

class ConsoleIOS : Console {

    override fun log(file: String?, function: String, message: String?) {
        val diagnostic = "$file|$function|${message ?: "Undefined"}"
        
        val isPreview = NSProcessInfo.processInfo.environment["XCODE_RUNNING_FOR_PLAYGROUNDS"] == "1"
        if (!isPreview) {
            logToFirebase(diagnostic)
        }
        NSLog(diagnostic)
    }

    private fun logToFirebase(diagnostic: String) {
        try {
            // Lazy access to Firebase to avoid early symbol resolution during Previews
            // TODO dev.gitlive.firebase.Firebase.crashlytics.log(diagnostic)
        } catch (e: Exception) {
            // Firebase not initialized or symbols missing
        }
    }
}

actual val console: Console = ConsoleIOS()
