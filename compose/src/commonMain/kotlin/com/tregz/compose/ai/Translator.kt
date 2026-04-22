package com.tregz.compose.ai

import com.tregz.compose.er.Trivia

interface Translator {
    suspend fun initialize() : Strings?
    suspend fun localize(trivia: Trivia)

    companion object {
        var isTranslating = false
    }
}