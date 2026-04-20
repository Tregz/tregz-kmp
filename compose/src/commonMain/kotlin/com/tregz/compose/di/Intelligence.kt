package com.tregz.compose.di

interface Intelligence {
    val creator: Creator?
    val translator: Translator?
}

class IntelligencePreview : Intelligence {
    override val creator: Creator? = null
    override val translator: Translator? = null
}