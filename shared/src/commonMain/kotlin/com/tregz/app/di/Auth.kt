package com.tregz.app.di

import com.tregz.compose.io.Response
import com.tregz.compose.io.model.User
import kotlinx.coroutines.flow.Flow

interface Auth {

    suspend fun login(context: Any?): Response<User>
    suspend fun logout(context: Any?)
    suspend fun user(context: Any?) : Flow<User>
}

expect val auth: Auth