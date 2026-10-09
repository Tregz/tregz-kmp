package com.tregz.quiz.compose.ai

interface Intelligence {
    val creator: Creator?
    val translator: Translator?
}

class IntelligencePreview : Intelligence {
    override val creator: Creator? = null
    override val translator: Translator? = null
}