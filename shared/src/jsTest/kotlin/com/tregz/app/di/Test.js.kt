package com.tregz.app.di

import kotlin.test.Test
import kotlin.test.assertTrue

class JsTest {
    @Test
    fun testJs() {
        val firebaseKey = secrets.getEnv(Secrets.FIREBASE_API_KEY)
        println("FIREBASE API KEY FROM SECRETS: '$firebaseKey'")
        assertTrue(firebaseKey.isNotEmpty(), "API KEY must not be empty")

        val geminiKey = secrets.getEnv(Secrets.GEMINI_API_KEY)
        println("GEMINI API KEY LUE: '$geminiKey'")
        assertTrue(geminiKey.isNotEmpty(), "API KEY must not be empty")
    }
}