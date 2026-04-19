package com.tregz.app

import com.tregz.reusable.di.language
import com.tregz.app.ai.Resources
import io.github.cdimascio.dotenv.dotenv
import io.mockk.every
import io.mockk.mockkObject
import io.mockk.unmockkObject
import kotlinx.coroutines.runBlocking
import kotlin.test.AfterTest
import kotlin.test.BeforeTest
import kotlin.test.Test
import kotlin.test.assertEquals

class Test {

    @BeforeTest
    fun before() {
        mockkObject(language)
        every { language.code } returns "fr"
    }

    @Test
    fun resources() = runBlocking {
        val dotenv = dotenv {
            directory = "/assets"
            filename = "env"
        }
        val strings = Resources(dotenv[System.GEMINI_API_KEY]).initialize()
        assertEquals("Bonjour !", strings?.txTitle)
    }

    @AfterTest
    fun after() {
        unmockkObject(language)
    }
}