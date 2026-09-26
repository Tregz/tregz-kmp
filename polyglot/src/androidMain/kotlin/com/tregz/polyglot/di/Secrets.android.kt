package com.tregz.polyglot.di

import io.github.cdimascio.dotenv.dotenv

class SecretsAndroid : Secrets {

    private val dotenv by lazy {
        try {
            dotenv {
                directory = "/assets"
                filename = "env"
            }
        } catch (_: Throwable) {
            null
        }
    }

    override fun getEnv(key: String): String {
        return dotenv?.get(key) ?: System.getenv(key) ?: ""
    }
}

actual val secrets: Secrets = SecretsAndroid()
