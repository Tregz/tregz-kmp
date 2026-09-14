package com.tregz.learning.data

import kotlinx.serialization.Serializable

@Serializable
data class TestCase(
    val input: String,
    val expectedOutput: String
)
