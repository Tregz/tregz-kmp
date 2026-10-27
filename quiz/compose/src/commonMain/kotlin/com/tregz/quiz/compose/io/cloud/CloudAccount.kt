package com.tregz.quiz.compose.io.cloud

import com.tregz.quiz.compose.io.model.User

interface CloudAccount {
    fun current() : User
    suspend fun observe(context: Any?, current: User, onAuthStateChanged: (User) -> Unit)
    suspend fun players(id: String) : List<User>
    suspend fun retrieve(context: Any?, onAuthFailure: (String) -> Unit): User
    suspend fun upload(user: User)

    /** A group code nobody uses yet: 3 digits, more once those are taken. */
    suspend fun suggestGroupCode(): String = "101"

    /** The best players of quiz [quizId] within group [code]. */
    suspend fun group(code: String, quizId: String): List<User> = emptyList()

    /** Adds [user] and their score on quiz [quizId] to group [code], then returns its best players. */
    suspend fun joinGroup(code: String, user: User, quizId: String): List<User> = emptyList()
}
