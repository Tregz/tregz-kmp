package com.tregz.quiz.compose.di


import kotlinx.browser.window

class LanguageJS : Language {
    override val code: String
        get() = window.navigator.language.split('-').first().ifBlank { "en" }
}

actual val language: Language = LanguageJS()