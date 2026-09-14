package com.tregz.learning.data

import kotlinx.serialization.Serializable

@Serializable
data class Challenge(
    val id: String,
    val title: String,
    val description: String,
    val difficulty: Difficulty,
    val testCases: List<TestCase>
)

enum class Difficulty {
    EASY, MEDIUM, HARD
}
