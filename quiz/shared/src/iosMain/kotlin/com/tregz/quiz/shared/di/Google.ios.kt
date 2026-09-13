package com.tregz.quiz.shared.di

import com.tregz.quiz.shared.io.model.Token

interface Google {
    suspend fun login(): Token?
    suspend fun logout()
}
