package com.tregz.app

import com.tregz.reusable.di.language
import com.tregz.app.er.Strings
import io.mockk.every
import io.mockk.mockkObject
import io.mockk.unmockkObject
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
    fun resources() = run {
        val en = Strings.en
        assertEquals("Hello!", en["hello"])
        assertEquals("fr", language.code)
    }

    @AfterTest
    fun after() {
        unmockkObject(language)
    }
}