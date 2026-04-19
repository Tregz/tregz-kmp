package com.tregz.app.di

class SecretsJs : Secrets {

    override fun getEnv(key: String): String {
        return when (key) {
            Secrets.FIREBASE_API_KEY -> getFirebaseApiKey()
            Secrets.GEMINI_API_KEY -> getGeminiApiKey()
            else -> ""
        }
    }

    private fun getFirebaseApiKey(): String {
        return js("process.env['${Secrets.FIREBASE_API_KEY}']") as? String ?: ""
    }

    private fun getGeminiApiKey(): String {
        return js("process.env['${Secrets.GEMINI_API_KEY}']") as? String ?: ""
    }
}

actual val secrets: Secrets = SecretsJs()