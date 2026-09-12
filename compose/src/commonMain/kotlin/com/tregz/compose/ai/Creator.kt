package com.tregz.compose.ai

import com.tregz.compose.io.model.Ask
import com.tregz.compose.io.Response
import com.tregz.compose.io.model.Trivia
import com.tregz.compose.io.model.User

interface Creator {
    suspend fun append(trivia: Trivia): Ask?
    suspend fun generate(subject: String, user: () -> User) : Trivia?
    suspend fun submit(subject: String) : Response<String>
}