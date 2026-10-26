package com.tregz.quiz.compose.io.model

import kotlinx.serialization.SerialName
import kotlinx.serialization.Serializable
import kotlinx.serialization.Transient

@Serializable
data class Trivia(
    @SerialName(NAME) val name: String,
    @SerialName(QUESTIONS) var questions: List<Ask>,
    @Transient var translated: Boolean = false,
    @Transient var user: () -> User = { User(null, null, null) }
) {
    constructor(name: String, questions: List<Ask>, user: () -> User) :
        this(name, questions, false, user)

    val difficults: Int
        get() = questions.count { it.difficulty == Difficulty.Expert }

    @Transient
    var id: String? = null

    @Transient
    var indexed: List<IndexedValue<Ask>>? = null

    val shuffled: List<IndexedValue<Ask>>
        get() {
            if (indexed == null) mix()
            return indexed ?: emptyList()
        }

    companion object {
        /** Firestore field names, shared with the queries and partial updates that address them. */
        const val NAME = "name"
        const val QUESTIONS = "questions"
    }

    fun first(default: Ask): IndexedValue<Ask> =
        shuffled.firstOrNull() ?: IndexedValue(0, default)

    fun mix() {
        val level = user().board(id).level
        val base = questions.withIndex().shuffled()
        indexed = if (level > 0) {
            val order = when (level) {
                Difficulty.Expert.ordinal -> listOf(
                    Difficulty.Expert,
                    Difficulty.Hard,
                    Difficulty.Easy,
                    Difficulty.Default)
                Difficulty.Hard.ordinal -> listOf(
                    Difficulty.Hard,
                    Difficulty.Easy,
                    Difficulty.Expert,
                    Difficulty.Default)
                else -> listOf(
                    Difficulty.Easy,
                    Difficulty.Hard,
                    Difficulty.Expert,
                    Difficulty.Default)
            }
            base.sortedBy { order.indexOf(it.value.difficulty) }
        } else base
    }
}