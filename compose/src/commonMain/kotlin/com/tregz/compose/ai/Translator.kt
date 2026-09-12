package com.tregz.compose.ai

import com.tregz.compose.io.model.Trivia

interface Translator {
    suspend fun generate() : Strings?
    suspend fun localize(trivia: Trivia)

    companion object {
        var isTranslating = false
    }
}