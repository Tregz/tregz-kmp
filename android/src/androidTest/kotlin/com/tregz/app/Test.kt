package com.tregz.app

import androidx.test.core.app.ApplicationProvider
import com.tregz.app.di.language
import com.tregz.app.io.cloud.Cloud
import dev.gitlive.firebase.Firebase
import dev.gitlive.firebase.initialize
import io.mockk.every
import io.mockk.mockkObject
import io.mockk.unmockkObject
import kotlinx.coroutines.runBlocking
import kotlinx.coroutines.test.runTest
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.BeforeEach
import org.junit.jupiter.api.AfterEach
import org.junit.jupiter.api.Test

class Test {

    @BeforeEach
    fun setUp() {
        Firebase.initialize(ApplicationProvider.getApplicationContext())
        mockkObject(language)
        every { language.code } returns "fr"
    }

    @Test
    fun players() = runTest {
        val users = Cloud.players("rYUFpz3YXZhW0vBGuSQY")
        val first = users.firstOrNull()
        println("First player name: ${first?.name}")
        assertEquals("Jérôme Robbins", first?.name)
    }

    @Test
    fun resources() = runBlocking {
        val strings = Cloud.localize()
        assertEquals("Quiz", strings?.txTitle)
    }

    @AfterEach
    fun after() {
        unmockkObject(language)
    }
}