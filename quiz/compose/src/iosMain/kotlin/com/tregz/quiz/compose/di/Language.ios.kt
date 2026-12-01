package com.tregz.quiz.compose.di

import platform.Foundation.NSLocale
import platform.Foundation.preferredLanguages

class LanguageIOS : Language {
    override val code: String
        get() {
            val lang = NSLocale.preferredLanguages.firstOrNull() as? String
            return lang?.split('-')?.first()?.ifBlank { null } ?: "en"
        }
}

actual val language: Language = LanguageIOS()