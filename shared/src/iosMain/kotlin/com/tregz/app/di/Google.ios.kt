package com.tregz.app.di

import com.tregz.app.er.Token

interface Google {
    suspend fun login(): Token?
    suspend fun logout()
}
