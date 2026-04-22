package com.tregz.compose.io.cloud

import com.tregz.compose.er.Trivia

interface Exam {
    suspend fun all() : List<String>
    suspend fun exists(subject: String) : Boolean
    suspend fun insert(data: Trivia) : String
    suspend fun retrieve(subject: String, onLocalize: suspend (Trivia) -> Unit) : Trivia?
    suspend fun update(id: String?, position: Int, success: Boolean)
}