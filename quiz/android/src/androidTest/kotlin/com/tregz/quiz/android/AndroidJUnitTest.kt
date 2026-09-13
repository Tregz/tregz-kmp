package com.tregz.quiz.android

import androidx.test.core.app.ApplicationProvider
import com.tregz.quiz.shared.ai.Texts
import com.tregz.quiz.shared.di.auth
import com.tregz.quiz.shared.io.cloud.Cloud
import com.tregz.quiz.compose.di.language
import dev.gitlive.firebase.Firebase
import dev.gitlive.firebase.auth.FirebaseUser
import dev.gitlive.firebase.initialize
import io.mockk.every
import io.mockk.mockkConstructor
import io.mockk.mockkObject
import io.mockk.unmockkAll
import kotlinx.coroutines.flow.firstOrNull
import kotlinx.coroutines.test.runTest
import org.junit.jupiter.api.AfterAll
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.BeforeAll
import org.junit.jupiter.api.Test

class AndroidJUnitTest {

    @Test
    fun players() = runTest {
        val users = Cloud.account.players("rYUFpz3YXZhW0vBGuSQY")
        val first = users.firstOrNull()
        println("First player name: ${first?.name}")
        assertEquals("Jérôme Robbins", first?.name)
    }

    @Test
    fun resources() = runTest {
        val strings = Texts().generate()
        assertEquals("Tregz | Quiz", strings?.txTitle)
        assertEquals("Anonyme", strings?.txAnonymous)
    }

    @Test
    fun score() = runTest {
        val user = auth.user(ApplicationProvider.getApplicationContext()).firstOrNull()
        assertEquals("Jérôme Robbins", user?.name) // TODO this is null
    }

    companion object {

        @JvmStatic
        @BeforeAll
        fun before() {
            Firebase.initialize(ApplicationProvider.getApplicationContext())
            mockkObject(language)
            every { language.code } returns "fr"

            mockkConstructor(FirebaseUser::class)
            every { anyConstructed<FirebaseUser>().email } returns "jerome@tregz.com"
            every { anyConstructed<FirebaseUser>().displayName } returns "Jerome Robbins"
            every { anyConstructed<FirebaseUser>().uid } returns "AUBvGJLD8dhPpKEciz5mocbd1R32"
        }

        @JvmStatic
        @AfterAll
        fun after() {
            unmockkAll()
        }
    }
}