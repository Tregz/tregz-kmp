package com.tregz.quiz.compose.io.model

import kotlinx.serialization.Serializable
import kotlinx.serialization.Transient

@Serializable
data class Ask(val inquiry: String, val options: List<String>) {

    var score: Int = 0
    var total: Int = 0

    @Transient
    lateinit var answers: List<Pair<String, Boolean>>

    init {
        val list = mutableListOf<Pair<String, Boolean>>()
        options.forEach { list.add(Pair(it, list.isEmpty())) }
        answers = list.shuffled()
    }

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