package com.tregz.polyglot.di

interface Secrets {
    fun getEnv(key: String): String

    companion object {
        const val GEMINI_API_KEY = "GEMINI_API_KEY"
    }
}

expect val secrets: Secrets
