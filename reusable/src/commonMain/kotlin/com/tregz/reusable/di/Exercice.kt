package com.tregz.reusable.di

import com.tregz.reusable.er.Trivia

interface Exercise {
    suspend fun exists(subject: String) : Boolean
    suspend fun insert(data: Trivia) : String
    suspend fun retrieve(subject: String, onLocalize: suspend (Trivia) -> Unit) : Trivia?
    suspend fun update(id: String?, position: Int, success: Boolean)
}