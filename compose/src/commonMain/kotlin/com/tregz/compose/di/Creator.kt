package com.tregz.compose.di

import com.tregz.reusable.er.Response
import com.tregz.reusable.er.Trivia
import com.tregz.reusable.er.User

interface Creator {
    suspend fun initialize(subject: String, user: () -> User) : Trivia?
    suspend fun submit(subject: String) : Response<String>
}