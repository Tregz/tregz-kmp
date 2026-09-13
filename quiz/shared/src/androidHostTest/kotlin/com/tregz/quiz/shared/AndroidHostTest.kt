package com.tregz.quiz.shared

import com.tregz.quiz.compose.di.language
import com.tregz.quiz.compose.ai.Strings
import io.mockk.every
import io.mockk.mockkObject
import io.mockk.unmockkObject
import kotlin.test.AfterTest
import kotlin.test.BeforeTest
import kotlin.test.Test
import kotlin.test.assertEquals

class AndroidHostTest {

    @BeforeTest
    fun before() {
        mockkObject(language)
        every { language.code } returns "fr"
    }

    @Test
    fun resources() = run {
        assertEquals("fr", language.code)
    }

    @AfterTest
    fun after() {
        unmockkObject(language)
    }
}