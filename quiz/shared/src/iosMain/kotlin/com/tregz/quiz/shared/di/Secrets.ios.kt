package com.tregz.quiz.shared.di

import platform.Foundation.NSBundle

class SecretsIOS : Secrets {

    override fun getEnv(key: String): String {
        val value = NSBundle.mainBundle.objectForInfoDictionaryKey(key) as? String ?: return ""
        // Without Config.xcconfig the plist keeps the literal build-setting reference "$(KEY)".
        return if (value.startsWith("$(")) "" else value
    }
}

actual val secrets: Secrets = SecretsIOS()