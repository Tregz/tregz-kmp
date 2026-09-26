package com.tregz.polyglot.ai

import com.tregz.polyglot.di.Secrets
import com.tregz.polyglot.di.secrets
import dev.shreyaspatil.ai.client.generativeai.GenerativeModel

object Gemini {
    private const val MODEL = "gemini-flash-lite-latest"

    private val secret = secrets.getEnv(Secrets.GEMINI_API_KEY)

    val flash: GenerativeModel? by lazy {
        try {
            if (secret.isNotBlank()) GenerativeModel(MODEL, secret) else null
        } catch (_: Throwable) {
            null
        }
    }
}
