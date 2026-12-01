package com.tregz.quiz.compose.io

import com.tregz.quiz.compose.io.model.User

data class Initializer(
    val subject: String = DEFAULT,
    val user: User = User(null, null, null)
) {

    companion object {
        const val DEFAULT = "World Capitals"
    }
}