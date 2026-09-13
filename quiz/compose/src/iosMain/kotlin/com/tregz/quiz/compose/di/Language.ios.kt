package com.tregz.quiz.compose.di

import platform.Foundation.NSLocale
import platform.Foundation.preferredLanguages

class LanguageIOS : Language {
    private val lang = NSLocale.preferredLanguages.firstOrNull() as? String

    override val code: String = lang?.split('-')?.first() ?: "en"
}

actual val language: Language = LanguageIOS()