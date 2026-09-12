package com.tregz.app.di

import com.tregz.app.io.model.Token

interface Google {
    suspend fun login(): Token?
    suspend fun logout()
}
