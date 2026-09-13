package com.tregz.quiz.compose.ai

import com.tregz.quiz.compose.io.model.Trivia

interface Translator {
    suspend fun generate() : Strings?
    suspend fun localize(trivia: Trivia)

    companion object {
        var isTranslating = false
    }
}