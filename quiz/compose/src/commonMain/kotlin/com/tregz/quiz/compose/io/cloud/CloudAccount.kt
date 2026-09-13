package com.tregz.quiz.compose.io.cloud

import com.tregz.quiz.compose.io.model.User

interface CloudAccount {
    fun current() : User
    suspend fun observe(context: Any?, current: User, onAuthStateChanged: (User) -> Unit)
    suspend fun players(id: String) : List<User>
    suspend fun retrieve(context: Any?, onAuthFailure: (String) -> Unit): User
    suspend fun upload(user: User)
}