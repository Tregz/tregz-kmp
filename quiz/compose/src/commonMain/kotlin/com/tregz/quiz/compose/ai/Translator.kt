package com.tregz.quiz.compose.ai

import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import com.tregz.quiz.compose.io.model.Trivia

interface Translator {
    suspend fun generate() : Strings?
    suspend fun localize(trivia: Trivia)

    companion object {
        var isTranslating by mutableStateOf(false)
    }
}