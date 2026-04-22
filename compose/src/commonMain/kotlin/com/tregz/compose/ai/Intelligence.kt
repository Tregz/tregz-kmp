package com.tregz.compose.ai

import com.tregz.compose.ai.Creator
import com.tregz.compose.ai.Translator

interface Intelligence {
    val creator: Creator?
    val translator: Translator?
}

class IntelligencePreview : Intelligence {
    override val creator: Creator? = null
    override val translator: Translator? = null
}