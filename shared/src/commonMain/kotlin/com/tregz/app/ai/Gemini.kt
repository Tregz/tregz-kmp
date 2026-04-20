package com.tregz.app.ai

import com.tregz.reusable.
import com.tregz.app.di.Secrets
import com.tregz.app.di.logging
import com.tregz.app.di.secrets
import dev.shreyaspatil.ai.client.generativeai.GenerativeModel

object Gemini {

    private val file = this::class.simpleName

    private val secret = secrets.getEnv(Secrets.GEMINI_API_KEY)

    val flash: GenerativeModel? by lazy {
        try {
            GenerativeModel("gemini-3.1-flash-lite-preview", secret)
        } catch (ex: Throwable) {
            logging.log(file, ::flash.name, ex.message)
            try {
                GenerativeModel("gemini-2.0-flash-lite", secret)
            } catch (ex: Throwable) {
                logging.log(file, ::flash.name, ex.message)
                null
            }
        }
    }
}