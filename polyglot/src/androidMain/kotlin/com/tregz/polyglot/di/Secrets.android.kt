package com.tregz.polyglot.di

import io.github.cdimascio.dotenv.Dotenv
import io.github.cdimascio.dotenv.dotenv

class SecretsAndroid : Secrets {

    // Only a successful load is cached, so a transient failure is retried on the next read.
    private var loaded: Dotenv? = null

    private fun env(): Dotenv? {
        loaded?.let { return it }
        return try {
            dotenv {
                directory = "/assets"
                filename = "env"
            }.also { loaded = it }
        } catch (ex: Throwable) {
            println("[Polyglot] dotenv load failed: ${ex.message}")
            null
        }
    }

    override fun getEnv(key: String): String {
        return env()?.get(key) ?: System.getenv(key) ?: ""
    }
}

actual val secrets: Secrets = SecretsAndroid()
