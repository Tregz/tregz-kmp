package com.tregz.compose.io.cloud

import com.tregz.compose.ai.Strings

interface CloudInterpret {

    suspend fun retrieve() : Strings?
    suspend fun upload(data: Strings)
}