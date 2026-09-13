package com.tregz.quiz.shared.di

import io.github.cdimascio.dotenv.dotenv

class SecretsAndroid : Secrets {

    private val dotenv = dotenv {
        directory = "/assets"
        filename = "env"
    }

    override fun getEnv(key: String): String {
        return dotenv[key] ?: ""
    }
}

actual val secrets: Secrets = SecretsAndroid()