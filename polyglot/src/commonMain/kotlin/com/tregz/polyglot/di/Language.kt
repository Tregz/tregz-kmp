package com.tregz.polyglot.di

interface Language {
    /** Primary language subtag only (e.g. "fr"). Read on every access, never cached. */
    val code: String

    /** Full BCP-47 tag when the platform provides one (e.g. "fr-CA"); defaults to [code]. */
    val tag: String
        get() = code
}

expect val language: Language
