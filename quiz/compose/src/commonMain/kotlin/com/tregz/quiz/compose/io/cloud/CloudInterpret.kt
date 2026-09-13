package com.tregz.quiz.compose.io.cloud

import com.tregz.quiz.compose.ai.Strings

interface CloudInterpret {

    suspend fun retrieve() : Strings?
    suspend fun upload(data: Strings)
}