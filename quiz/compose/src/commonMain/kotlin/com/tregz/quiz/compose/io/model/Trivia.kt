package com.tregz.quiz.compose.io.model

import kotlinx.serialization.Serializable
import kotlinx.serialization.Transient

@Serializable
data class Trivia(
    val name: String,
    var questions: List<Ask>,
    @Transient var user: () -> User = { User(null, null, null) }) {

    @Transient
    val file = this::class.simpleName

    val difficults: Int
        get() { return questions.filter { it.difficulty == Difficulty.Expert }.size }

    @Transient
    var id: String? = null

    @Transient
    var indexed: List<IndexedValue<Ask>>? = null

    val shuffled: List<IndexedValue<Ask>>
        get() {
            if (indexed == null) mix()
            return indexed ?: emptyList()
        }

    @Transient
    var translated: Boolean = false

    fun first(default: Ask): IndexedValue<Ask> {
        return if (shuffled.isEmpty()) {
            IndexedValue(0, default)
        } else {
            //console.log(file, ::first.name, "Question: ${shuffled[0].index}")
            shuffled[0]
        }
    }

    fun mix() {
        val level = user().board(id).level
        val base = questions.mapIndexed { index, ask -> IndexedValue(index, ask) }.shuffled()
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

    companion object
}