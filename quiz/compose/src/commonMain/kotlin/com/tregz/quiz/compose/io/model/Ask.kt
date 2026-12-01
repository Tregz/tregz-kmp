package com.tregz.quiz.compose.io.model

import kotlinx.serialization.Serializable
import kotlinx.serialization.Transient

@Serializable
data class Ask(val inquiry: String, val options: List<String>) {

    var score: Int = 0
    var total: Int = 0

    @Transient
    var answers: List<Pair<String, Boolean>> = options.mapIndexed { index, option ->
        val formatted = if (option.isNotEmpty() && option.first().isLowerCase()) {
            option.replaceFirstChar { if (it.isLowerCase()) it.titlecase() else "$it" }
        } else option
        formatted to (index == 0)
    }.shuffled()

    val difficulty: Difficulty
        // TODO total should be > 5 else Difficulty.Unknown
        get() = if (total == 0) Difficulty.Default
        else {
            val ratio = (total - score).toDouble() / total
            when {
                ratio <= 0.333 -> Difficulty.Easy
                ratio <= 0.666 -> Difficulty.Hard
                else -> Difficulty.Expert
            }
        }

}