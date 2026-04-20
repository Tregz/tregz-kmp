package com.tregz.compose.di

import com.tregz.reusable.er.Strings
import com.tregz.reusable.er.Trivia

interface Translator {
    suspend fun initialize() : Strings?
    suspend fun localize(trivia: Trivia)

    companion object {
        var isTranslating = false
    }
}