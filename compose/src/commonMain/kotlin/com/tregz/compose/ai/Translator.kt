package com.tregz.compose.ai

import com.tregz.compose.er.Trivia

interface Translator {
    suspend fun generate() : Strings?
    suspend fun localize(trivia: Trivia)

    companion object {
        var isTranslating = false
    }
}