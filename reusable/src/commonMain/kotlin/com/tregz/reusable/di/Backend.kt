package com.tregz.reusable.di

import com.tregz.reusable.er.Strings
import com.tregz.reusable.er.Trivia
import com.tregz.reusable.er.User

interface Backend {
    suspend fun exists(subject: String) : Boolean
    fun initialize(platform: String)
    suspend fun localize() : Strings?
    suspend fun login(context: Any?, current: User, onAuthStateChanged: (User) -> Unit)
    suspend fun quiz(subject: String, onLocalize: suspend (Trivia) -> Unit) : Trivia?
    suspend fun players(id: String) : List<User>
    suspend fun retrieve(context: Any?) : User
    suspend fun upload(data: Strings)
    suspend fun upload(data: Trivia) : String
    suspend fun upload(id: String?, position: Int, success: Boolean)
    suspend fun upload(user: User)
}

class BackendPreview : Backend {

    override suspend fun exists(subject: String): Boolean {
        // do nothing
        return false
    }

    override fun initialize(platform: String) {
        // do nothing
    }

    override suspend fun localize(): Strings? {
        // do nothing
        return null
    }

    override suspend fun login(context: Any?, current: User, onAuthStateChanged: (User) -> Unit) {
        // do nothing
        return
    }

    override suspend fun players(id: String) : List<User> {
        // do nothing
        return listOf()
    }

    override suspend fun quiz(subject: String, onLocalize: suspend (Trivia) -> Unit): Trivia? {
        // do nothing
        return null
    }

    override suspend fun retrieve(context: Any?): User {
        // do nothing
        return User(null, null, null)
    }

    override suspend fun upload(data: Trivia) : String {
        // do nothing
        return "Unknown_id"
    }

    override suspend fun upload(data: Strings) {
        // do nothing
    }

    override suspend fun upload(id: String?, position: Int, success: Boolean) {
        // do nothing
    }

    override suspend fun upload(user: User) {
        // do nothing
    }
}