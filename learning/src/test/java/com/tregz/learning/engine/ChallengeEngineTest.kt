package com.tregz.learning.engine

import com.tregz.learning.data.Challenge
import com.tregz.learning.data.Difficulty
import com.tregz.learning.data.TestCase
import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test

class ChallengeEngineTest {

    private val engine = ChallengeEngine()

    @Test
    fun testJavaSolution() {
        val challenge = Challenge(
            id = "1",
            title = "Reverse String",
            description = "Reverse the input string",
            difficulty = Difficulty.EASY,
            testCases = listOf(
                TestCase(input = "hello", expectedOutput = "olleh"),
                TestCase(input = "world", expectedOutput = "dlrow")
            )
        )

        val results = engine.execute(
            challenge,
            "com.tregz.learning.samples.JavaSolution",
            "reverse"
        )

        assertEquals(2, results.size)
        assertTrue("All test cases should pass for JavaSolution", results.all { it.isSuccess })
    }

    @Test
    fun testKotlinSolution() {
        val challenge = Challenge(
            id = "2",
            title = "Uppercase String",
            description = "Convert input string to uppercase",
            difficulty = Difficulty.EASY,
            testCases = listOf(
                TestCase(input = "hello", expectedOutput = "HELLO"),
                TestCase(input = "kotlin", expectedOutput = "KOTLIN")
            )
        )

        val results = engine.execute(
            challenge,
            "com.tregz.learning.samples.KotlinSolution",
            "toUpperCase"
        )

        assertEquals(2, results.size)
        assertTrue("All test cases should pass for KotlinSolution", results.all { it.isSuccess })
    }

    @Test
    fun testHandleExceptions() {
        val challenge = Challenge(
            id = "3",
            title = "Fail Challenge",
            description = "Should fail",
            difficulty = Difficulty.EASY,
            testCases = listOf(
                TestCase(input = "fail", expectedOutput = "success")
            )
        )

        // Class that doesn't exist
        val results1 = engine.execute(challenge, "NonExistentClass", "method")
        assertEquals(1, results1.size)
        assertTrue("Result should be failure for non-existent class", !results1[0].isSuccess)
        assertTrue("Error message should be present", results1[0].error != null)

        // Method that doesn't exist
        val results2 = engine.execute(challenge, "com.tregz.learning.samples.KotlinSolution", "nonExistentMethod")
        assertEquals(1, results2.size)
        assertTrue("Result should be failure for non-existent method", !results2[0].isSuccess)
        assertTrue("Error message should be present", results2[0].error != null)
    }
}
