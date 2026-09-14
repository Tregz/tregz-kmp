package com.tregz.learning.engine

import com.tregz.learning.data.Challenge
import com.tregz.learning.data.Result
import com.tregz.learning.data.TestCase

class ChallengeEngine {

    /**
     * Executes a specified method of a given class using reflection.
     *
     * @param challenge The challenge containing test cases.
     * @param className The fully qualified name of the solution class.
     * @param methodName The name of the method to execute.
     * @return A list of Result objects indicating success or failure for each test case.
     */
    fun execute(challenge: Challenge, className: String, methodName: String): List<Result> {
        val results = mutableListOf<Result>()

        try {
            val clazz = Class.forName(className)
            val instance = clazz.getDeclaredConstructor().newInstance()
            
            // Find the method. Assuming it takes one String parameter for simplicity.
            // In a more robust implementation, we might want to handle different parameter types.
            val method = clazz.methods.find { it.name == methodName && it.parameterCount == 1 }
                ?: throw NoSuchMethodException("Method $methodName with 1 parameter not found in $className")

            for (testCase in challenge.testCases) {
                try {
                    val output = method.invoke(instance, testCase.input)
                    val outputString = output?.toString() ?: "null"
                    val isSuccess = outputString == testCase.expectedOutput
                    results.add(
                        Result(
                            challengeId = challenge.id,
                            isSuccess = isSuccess,
                            output = outputString
                        )
                    )
                } catch (e: Exception) {
                    results.add(
                        Result(
                            challengeId = challenge.id,
                            isSuccess = false,
                            error = e.cause?.message ?: e.message
                        )
                    )
                }
            }
        } catch (e: Exception) {
            results.add(
                Result(
                    challengeId = challenge.id,
                    isSuccess = false,
                    error = "Engine error: ${e.message}"
                )
            )
        }

        return results
    }
}
