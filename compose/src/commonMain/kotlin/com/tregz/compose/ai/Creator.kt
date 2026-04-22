package com.tregz.compose.ai

import com.tregz.compose.io.Response
import com.tregz.compose.er.Trivia
import com.tregz.compose.er.User

interface Creator {
    suspend fun initialize(subject: String, user: () -> User) : Trivia?
    suspend fun submit(subject: String) : Response<String>
}