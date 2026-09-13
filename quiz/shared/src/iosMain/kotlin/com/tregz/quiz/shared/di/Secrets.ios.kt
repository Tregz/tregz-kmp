package com.tregz.quiz.shared.di

import platform.Foundation.NSBundle

class SecretsIOS : Secrets {

    override fun getEnv(key: String): String {
        return NSBundle.mainBundle.objectForInfoDictionaryKey(key) as? String ?: ""
    }
}

actual val secrets: Secrets = SecretsIOS()