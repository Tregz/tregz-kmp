package com.tregz.reusable.di

import com.tregz.reusable.er.User

interface Account {
    fun current() : User
    suspend fun login(context: Any?, current: User, onAuthStateChanged: (User) -> Unit)
    suspend fun players(id: String) : List<User>
    suspend fun retrieve(context: Any?): User
    suspend fun upload(user: User)
}