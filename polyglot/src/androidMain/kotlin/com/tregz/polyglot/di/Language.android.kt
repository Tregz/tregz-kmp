package com.tregz.polyglot.di

import java.util.Locale

class LanguageAndroid : Language {
    override val code: String
        get() = Locale.getDefault().language

    override val tag: String
        get() = Locale.getDefault().toLanguageTag()
}

actual val language: Language = LanguageAndroid()
