package com.tregz.quiz.compose.di

import java.util.Locale

class LanguageAndroid : Language {
    override val code: String
        get() = Locale.getDefault().language.ifBlank { "en" }
}

actual val language: Language = LanguageAndroid()