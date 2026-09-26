package com.tregz.polyglot.di

import kotlinx.browser.window

class LanguageJS : Language {
    override val code: String by lazy { window.navigator.language.split('-').first() }
}

actual val language: Language = LanguageJS()
