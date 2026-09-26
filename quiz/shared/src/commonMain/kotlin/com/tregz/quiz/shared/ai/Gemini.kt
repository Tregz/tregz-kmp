package com.tregz.quiz.shared.ai

import com.tregz.polyglot.ai.Gemini as PolyglotGemini
import dev.shreyaspatil.ai.client.generativeai.GenerativeModel

object Gemini {
    val flash: GenerativeModel?
        get() = PolyglotGemini.flash
}

