package com.tregz.quiz.shared.di

class SecretsJs : Secrets {

    override fun getEnv(key: String): String {
        return when (key) {
            Secrets.GEMINI_API_KEY -> getGeminiApiKey()
            else -> ""
        }
    }

    private fun getGeminiApiKey(): String {
        return js("process.env['${Secrets.GEMINI_API_KEY}']") as? String ?: ""
    }
}

actual val secrets: Secrets = SecretsJs()