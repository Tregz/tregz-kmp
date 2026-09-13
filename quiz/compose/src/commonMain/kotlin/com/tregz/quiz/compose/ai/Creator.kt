package com.tregz.quiz.compose.ai

import com.tregz.quiz.compose.io.model.Ask
import com.tregz.quiz.compose.io.Response
import com.tregz.quiz.compose.io.model.Trivia
import com.tregz.quiz.compose.io.model.User

interface Creator {
    suspend fun append(trivia: Trivia): Ask?
    suspend fun generate(subject: String, user: () -> User) : Trivia?
    suspend fun submit(subject: String) : Response<String>
}