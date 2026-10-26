package com.tregz.quiz.compose.io.model

import kotlinx.serialization.SerialName
import kotlinx.serialization.Serializable
import kotlinx.serialization.Transient

@Serializable
data class User(
    val email: String?,
    @SerialName(NAME) val name: String?,
    @SerialName(UID) var uid: String?,  // Auth identifier (updated)
    val quizzes: MutableMap<String, Int> = mutableMapOf()) {

    @Transient
    var id: String? = null // Firebase document id

    val scoreboard: MutableList<Board> = mutableListOf()

    companion object {
        /** Firestore field names, shared with the partial updates that address them. */
        const val NAME = "name"
        const val UID = "uid"
    }

    fun board(id: String?): Board =
        scoreboard.firstOrNull { it.id == id } ?: Board(id ?: "Undefined").also { scoreboard.add(it) }

    /** Read-only score lookup: unlike [board] it never adds a board to this user. */
    fun points(id: String?): Int = scoreboard.firstOrNull { it.id == id }?.points ?: 0

    val username: String?
        get() = name?.substringBefore(" ")?.takeIf { it.isNotEmpty() }

}