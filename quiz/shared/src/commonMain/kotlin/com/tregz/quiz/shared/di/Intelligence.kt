package com.tregz.quiz.shared.di

import com.tregz.quiz.shared.ai.Texts
import com.tregz.quiz.shared.ai.Subjects
import com.tregz.quiz.compose.ai.Creator
import com.tregz.quiz.compose.ai.Intelligence
import com.tregz.quiz.compose.ai.Translator

class IntelligenceShared : Intelligence {
    override val creator: Creator? by lazy { Subjects() }
    override val translator: Translator? by lazy { Texts() }
}