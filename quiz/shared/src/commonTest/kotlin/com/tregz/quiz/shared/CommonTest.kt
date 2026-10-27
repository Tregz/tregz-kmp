package com.tregz.quiz.shared


import com.tregz.quiz.compose.ai.SubjectAssessment
import com.tregz.quiz.compose.io.model.Ask
import com.tregz.quiz.compose.io.model.Difficulty
import com.tregz.quiz.compose.io.model.Trivia
import com.tregz.quiz.compose.io.model.User
import com.tregz.quiz.shared.ai.Subjects
import com.tregz.quiz.shared.io.model.Group
import kotlin.random.Random
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertIs
import kotlin.test.assertNull
import kotlin.test.assertTrue

class CommonTest {

    private val questions = listOf(
        Ask("Easy", listOf("", "", "", "")).apply {
            score = 2
            total = 2
        },
        Ask("Hard", listOf("", "", "", "")).apply {
            score = 1
            total = 2
        },
        Ask("Expert", listOf("", "", "", "")).apply {
            score = 0
            total = 2
        }
    )

    @Test
    fun difficulty() {
        assertEquals(Difficulty.Easy, questions[0].difficulty)
        assertEquals(Difficulty.Hard, questions[1].difficulty)
        assertEquals(Difficulty.Expert, questions[2].difficulty)
    }

    @Test
    fun mix() {
        val user = User(null, null, null)
        val trivia = Trivia("The Beatles", questions, { user }).apply { id = "Undefined" }
        mix(user, trivia, Difficulty.Easy)
        mix(user, trivia, Difficulty.Hard)
        mix(user, trivia, Difficulty.Expert)
    }

    private fun mix(user: User, trivia: Trivia, difficulty: Difficulty) {
        user.board(trivia.id).level = difficulty.ordinal
        trivia.mix()
        val actual = trivia.first(questions[0]).value.difficulty
        assertEquals(difficulty, actual)
    }

    @Test
    fun subjectSimilarToTheCatalogIsCovered() {
        val catalog = listOf("World Capitals", "The Beatles", "Volcanoes & Ring of Fire")
        assertEquals("The Beatles", Subjects.similar("beatles", catalog))
        assertEquals("World Capitals", Subjects.similar("World capital", catalog))
        assertNull(Subjects.similar("Capitals", catalog))
        assertNull(Subjects.similar("The Rolling Stones", catalog))
        assertNull(Subjects.similar("The", catalog))
    }

    @Test
    fun subjectFallbackNeedsLetters() {
        assertTrue(Subjects.qualifies("Jazz"))
        assertFalse(Subjects.qualifies("42"))
        assertFalse(Subjects.qualifies(" a "))
        assertEquals(SubjectAssessment.Valid("Opera"), Subjects.fallback(" opera "))
        assertIs<SubjectAssessment.Unqualified>(Subjects.fallback("!!"))
    }

    @Test
    fun groupRanksTheFourBestOfTheQuiz() {
        val group = Group(
            members = mapOf("a" to "Ann", "b" to "Bob", "c" to "", "d" to "Dee", "e" to "Eve"),
            scores = mapOf(
                "q1" to mapOf("a" to 3, "b" to 7, "c" to 5, "d" to 1, "e" to 5),
                "q2" to mapOf("a" to 9)
            )
        )
        val ranking = group.ranking("q1")
        assertEquals(listOf("b", "c", "e", "a"), ranking.map { it.uid })
        assertEquals(listOf(7, 5, 5, 3), ranking.map { it.quizzes["q1"] })
        assertNull(ranking[1].name)
        assertEquals("b", ranking[0].id)
        assertTrue(group.ranking("missing").isEmpty())

        // Custom ranking limit and empty quiz isolation
        val topTwo = group.ranking("q1", limit = 2)
        assertEquals(2, topTwo.size)
        assertEquals("b", topTwo[0].uid)
        assertEquals("c", topTwo[1].uid)
        assertEquals(1, group.ranking("q2").size)
    }

    @Test
    fun groupCodesHaveTheRequestedDigits() {
        val random = Random(7)
        repeat(100) {
            val code = Group.code(3, random)
            assertEquals(3, code.length)
            assertTrue(Group.isCode(code))
            assertFalse(code.startsWith('0'))
        }
        assertEquals(4, Group.code(4, random).length)
        assertEquals(3, Group.code(1, random).length)
        assertFalse(Group.isCode(""))
        assertFalse(Group.isCode("12"))
        assertFalse(Group.isCode("012"))
        assertFalse(Group.isCode("12a"))
        assertFalse(Group.isCode(" 123"))
        assertFalse(Group.isCode("123 "))
        assertTrue(Group.isCode("123"))
        assertTrue(Group.isCode("1234"))
    }
}