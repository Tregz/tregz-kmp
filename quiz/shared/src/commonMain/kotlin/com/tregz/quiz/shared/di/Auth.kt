package com.tregz.quiz.shared.di

import com.tregz.quiz.compose.io.Response
import com.tregz.quiz.compose.io.model.User
import kotlinx.coroutines.flow.Flow

interface Auth {

    suspend fun login(context: Any?): Response<User>
    suspend fun logout(context: Any?)
    suspend fun user(context: Any?) : Flow<User>
}

expect val auth: Auth