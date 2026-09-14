package com.tregz.learning.data

import kotlinx.serialization.Serializable

@Serializable
data class Result(
    val challengeId: String,
    val isSuccess: Boolean,
    val output: String? = null,
    val error: String? = null
)
