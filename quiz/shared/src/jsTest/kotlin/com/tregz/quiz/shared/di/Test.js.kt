package com.tregz.quiz.shared.di

import kotlin.test.Test
import kotlin.test.assertTrue

class JsTest {
    @Test
    fun testJs() {
        // Never print the value — test logs are not a safe place for a key.
        val geminiKey = secrets.getEnv(Secrets.GEMINI_API_KEY)
        assertTrue(geminiKey.isNotEmpty(), "GEMINI_API_KEY must be resolvable on JS")
    }
}
