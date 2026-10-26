package com.tregz.quiz.compose.io.model

import kotlinx.serialization.Serializable

@Serializable
data class Board(
    val id: String,
    val scores: MutableMap<String, Boolean> = mutableMapOf()) {

    val answered: Int
        get() = scores.size

    var level: Int = 0
        set(value) {
            field = value.coerceIn(0, Difficulty.entries.lastIndex)
        }

    val points: Int
        get() = scores.values.count { it }
}

