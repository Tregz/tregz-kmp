package com.tregz.quiz.compose.io.cloud

import com.tregz.quiz.compose.ai.Localized
import com.tregz.quiz.compose.io.model.Ask
import com.tregz.quiz.compose.io.model.Trivia

interface CloudExam {
    suspend fun all() : List<String>
    suspend fun catalog(): Map<String, List<String>> = emptyMap()
    suspend fun exists(subject: String) : Boolean
    suspend fun insert(data: Trivia) : String
    suspend fun insert(id: String, data: Ask)
    suspend fun localize(id: String, data: Localized)
    suspend fun localize(id: String, data: List<Localized>)
    suspend fun retrieve(
        subject: String,
        onAppend: suspend (Trivia) -> Unit,
        onLocalize: suspend (Trivia) -> Unit
    ) : Trivia?
    suspend fun update(id: String?, position: Int, success: Boolean)
}