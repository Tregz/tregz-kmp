package com.tregz.quiz.compose.ai

import com.tregz.quiz.compose.ai.Creator
import com.tregz.quiz.compose.ai.Translator

interface Intelligence {
    val creator: Creator?
    val translator: Translator?
}

class IntelligencePreview : Intelligence {
    override val creator: Creator? = null
    override val translator: Translator? = null
}