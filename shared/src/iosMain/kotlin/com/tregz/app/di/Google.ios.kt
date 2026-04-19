package com.tregz.app.di

interface Google {
    suspend fun login()
    suspend fun logout()
}