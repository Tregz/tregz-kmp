package com.tregz.polyglot.di

import platform.Foundation.NSLocale
import platform.Foundation.currentLocale
import platform.Foundation.languageCode

class LanguageIOS : Language {
    override val code: String
        get() = NSLocale.currentLocale.languageCode
}

actual val language: Language = LanguageIOS()
