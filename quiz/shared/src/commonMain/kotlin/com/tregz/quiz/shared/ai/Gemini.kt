package com.tregz.quiz.shared.ai

import com.tregz.quiz.shared.di.Secrets
import com.tregz.quiz.shared.di.logging
import com.tregz.quiz.shared.di.secrets
import dev.shreyaspatil.ai.client.generativeai.GenerativeModel

object Gemini {

    /**
     * Rolling alias rather than a pinned version.
     *
     * Google retires dated model ids — `gemini-2.0-flash-lite` now answers 404 with
     * "no longer available", and pinned `-preview` ids disappear once they graduate.
     * The `-latest` aliases are maintained by Google to point at the current release of
     * that tier, so this string keeps working without a code change.
     *
     * Flash-Lite is the cheapest and fastest tier, which suits this workload: short
     * structured-JSON trivia questions and UI string translation, at volume. Swap to
     * "gemini-flash-latest" (same aliasing, more capable, higher cost per token) if
     * generation quality ever becomes the bottleneck.
     */
    private const val MODEL = "gemini-flash-lite-latest"

    private val file = this::class.simpleName

    private val secret = secrets.getEnv(Secrets.GEMINI_API_KEY)

    /**
     * Note this only fails here if construction itself throws — the constructor performs
     * no network call, so an unavailable model or an exhausted quota surfaces later, at
     * the [GenerativeModel.generateContent] call site. Each caller already guards for that.
     */
    val flash: GenerativeModel? by lazy {
        try {
            GenerativeModel(MODEL, secret)
        } catch (ex: Throwable) {
            logging.debug(file, ::flash.name, ex.message)
            null
        }
    }
}
