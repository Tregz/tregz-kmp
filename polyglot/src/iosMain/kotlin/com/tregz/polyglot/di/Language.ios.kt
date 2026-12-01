package com.tregz.polyglot.di

import platform.Foundation.NSLocale
import platform.Foundation.currentLocale
import platform.Foundation.languageCode
import platform.Foundation.localeIdentifier

class LanguageIOS : Language {
    override val code: String
        get() = NSLocale.currentLocale.languageCode

    override val tag: String
        get() = NSLocale.currentLocale.localeIdentifier.replace('_', '-')
}

actual val language: Language = LanguageIOS()
