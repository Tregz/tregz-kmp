package com.tregz.quiz.compose.io.model

import kotlinx.serialization.Serializable
import kotlinx.serialization.Transient

@Serializable
data class User(
    val email: String?,
    val name: String?,
    var uid: String?,  // Auth identifier (updated)
    val quizzes: MutableMap<String, Int> = mutableMapOf()) {

    @Transient
    var id: String? = null // Firebase document id

    val scoreboard: MutableList<Board> = mutableListOf()

    fun board(id: String?): Board =
        scoreboard.firstOrNull { it.id == id } ?: Board(id ?: "Undefined").also { scoreboard.add(it) }

    val username: String?
        get() = name?.substringBefore(" ")?.takeIf { it.isNotEmpty() }

}