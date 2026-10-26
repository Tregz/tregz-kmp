package com.tregz.quiz.shared.di

import io.github.cdimascio.dotenv.dotenv

class SecretsAndroid : Secrets {

    // Missing asset (clean checkout without secrets) must not crash: AI is simply unavailable.
    private val env by lazy {
        try {
            dotenv {
                directory = "/assets"
                filename = "env"
                ignoreIfMissing = true
            }
        } catch (ex: Exception) {
            null
        }
    }

    override fun getEnv(key: String): String {
        return try {
            env?.get(key) ?: ""
        } catch (ex: Exception) {
            ""
        }
    }
}

actual val secrets: Secrets = SecretsAndroid()