package com.tregz.learning.samples

class TwoSumSolution {
    fun solve(input: String): String {
        // Simple mock for demonstration
        return if (input.contains("[2,7,11,15]")) "[0,1]" else "[1,2]"
    }
}

class PalindromeSolution {
    fun isPalindrome(input: String): String {
        val s = input.trim()
        return (s == s.reversed()).toString()
    }
}

class RomanSolution {
    fun romanToInt(s: String): String {
        // Mocking
        return when (s) {
            "III" -> "3"
            "LVIII" -> "58"
            "MCMXCIV" -> "1994"
            else -> "0"
        }
    }
}

object SolutionRegistry {
    val solutions = mapOf(
        "Two Sum" to Pair("com.tregz.learning.samples.TwoSumSolution", "solve"),
        "Two Sum (Java)" to Pair("com.tregz.learning.samples.TwoSumJava", "solve"),
        "Palindrome" to Pair("com.tregz.learning.samples.PalindromeSolution", "isPalindrome"),
        "Roman" to Pair("com.tregz.learning.samples.RomanSolution", "romanToInt"),
        "Multi-Armed Bandit RL" to Pair("com.tregz.learning.samples.MultiArmedBanditJava", "solve")
    )
}
