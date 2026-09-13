package com.tregz.quiz.compose.io.model

import kotlinx.serialization.Serializable

@Serializable
data class Board(
    val id: String,
    val scores: MutableMap<String, Boolean> = mutableMapOf<String, Boolean>()) {

    val answered: Int
        get() = scores.size

    var level: Int = 0

    val points: Int
        get() = scores.filter { it.value }.size

}

