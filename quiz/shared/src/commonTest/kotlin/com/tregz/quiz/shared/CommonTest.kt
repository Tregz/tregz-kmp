package com.tregz.quiz.shared


import com.tregz.quiz.compose.io.model.Ask
import com.tregz.quiz.compose.io.model.Difficulty
import com.tregz.quiz.compose.io.model.Trivia
import com.tregz.quiz.compose.io.model.User
import kotlin.test.Test
import kotlin.test.assertEquals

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
}