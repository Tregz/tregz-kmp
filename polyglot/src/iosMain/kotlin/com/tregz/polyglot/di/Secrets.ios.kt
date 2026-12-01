package com.tregz.polyglot.di

import platform.Foundation.NSBundle

class SecretsIOS : Secrets {

    override fun getEnv(key: String): String {
        val value = (NSBundle.mainBundle.objectForInfoDictionaryKey(key) as? String)?.trim().orEmpty()
        // An unresolved Xcode build setting arrives as the literal "$(NAME)": treat it as blank.
        if (value.startsWith("$(") && value.endsWith(")")) return ""
        return value
    }
}

actual val secrets: Secrets = SecretsIOS()
