package com.tregz.polyglot.di

import java.util.Locale

class LanguageAndroid : Language {
    override val code: String = Locale.getDefault().language
}

actual val language: Language = LanguageAndroid()
