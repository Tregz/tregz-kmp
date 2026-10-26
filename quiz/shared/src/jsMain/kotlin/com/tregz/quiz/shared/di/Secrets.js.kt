package com.tregz.quiz.shared.di

class SecretsJs : Secrets {

    override fun getEnv(key: String): String {
        return when (key) {
            Secrets.GEMINI_API_KEY -> getGeminiApiKey()
            else -> ""
        }
    }

    private fun getGeminiApiKey(): String {
        // webpack DefinePlugin inlines process.env.GEMINI_API_KEY; it is absent when env.js is missing.
        return try {
            js("process.env['${Secrets.GEMINI_API_KEY}']") as? String ?: ""
        } catch (ex: Throwable) {
            ""
        }
    }
}

actual val secrets: Secrets = SecretsJs()