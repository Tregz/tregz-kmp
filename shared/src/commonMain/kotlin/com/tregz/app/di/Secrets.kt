package com.tregz.app.di

interface Secrets {

    fun getEnv(key: String): String

    companion object {
        const val GEMINI_API_KEY = "GEMINI_API_KEY"
        const val FIREBASE_API_KEY = "FIREBASE_API_KEY"
        const val OAUTH_CLIENT_ID = "OAUTH_CLIENT_ID"
    }
}

expect val secrets: Secrets