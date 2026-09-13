package com.tregz.quiz.shared

import com.tregz.quiz.compose.di.Language
import dev.mokkery.answering.returns
import dev.mokkery.every
import dev.mokkery.mock
import kotlin.test.Test
import kotlin.test.assertEquals

class AndroidDeviceTest {

    val language = mock<Language> {
        every { code } returns "fr"
    }

    @Test
    fun french() {
        assertEquals("fr", language.code)
    }
}