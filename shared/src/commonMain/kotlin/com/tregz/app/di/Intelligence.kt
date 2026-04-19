package com.tregz.app.di

import com.tregz.app.ai.Resources
import com.tregz.app.ai.Subjects
import com.tregz.compose.di.Creator
import com.tregz.compose.di.Intelligence
import com.tregz.compose.di.Translator

class IntelligenceShared : Intelligence {
    override val creator: Creator? by lazy { Subjects() }
    override val translator: Translator? by lazy { Resources() }
}