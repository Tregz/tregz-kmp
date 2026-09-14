package com.tregz.learning.data

object ChallengeRepository {
    val challenges = listOf(
        Challenge(
            id = "1",
            title = "Two Sum",
            description = "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.",
            difficulty = Difficulty.EASY,
            testCases = listOf(
                TestCase(input = "[2,7,11,15], 9", expectedOutput = "[0,1]"),
                TestCase(input = "[3,2,4], 6", expectedOutput = "[1,2]")
            )
        ),
        Challenge(
            id = "2",
            title = "Palindrome Number",
            description = "Given an integer x, return true if x is a palindrome, and false otherwise.",
            difficulty = Difficulty.EASY,
            testCases = listOf(
                TestCase(input = "121", expectedOutput = "true"),
                TestCase(input = "-121", expectedOutput = "false"),
                TestCase(input = "10", expectedOutput = "false")
            )
        ),
        Challenge(
            id = "3",
            title = "Roman to Integer",
            description = "Roman numerals are represented by seven different symbols: I, V, X, L, C, D and M.",
            difficulty = Difficulty.EASY,
            testCases = listOf(
                TestCase(input = "III", expectedOutput = "3"),
                TestCase(input = "LVIII", expectedOutput = "58"),
                TestCase(input = "MCMXCIV", expectedOutput = "1994")
            )
        ),
        Challenge(
            id = "4",
            title = "Multi-Armed Bandit RL",
            description = "Implement an Epsilon-Greedy Q-Learning agent to identify the optimal arm among stochastic rewards.",
            difficulty = Difficulty.MEDIUM,
            testCases = listOf(
                TestCase(input = "bandit_test:5:0.2,0.8,0.5,0.1,0.3", expectedOutput = "PASS"),
                TestCase(input = "bandit_test:3:1.5,4.2,2.8", expectedOutput = "PASS")
            )
        )
    )

    fun getChallenge(id: String): Challenge? = challenges.find { it.id == id }
}
