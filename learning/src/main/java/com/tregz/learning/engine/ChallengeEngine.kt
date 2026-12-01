package com.tregz.learning.engine

import com.tregz.learning.data.Challenge
import com.tregz.learning.data.Result
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.TimeoutCancellationException
import kotlinx.coroutines.runInterruptible
import kotlinx.coroutines.withContext
import kotlinx.coroutines.withTimeout

class ChallengeEngine {

    /**
     * Runs [execute] off the main thread with a deadline, so a solution that loops forever
     * cannot freeze the UI. A solution stuck in a pure CPU loop cannot be interrupted and keeps
     * its worker thread until it returns, but the caller always gets a timeout result.
     */
    suspend fun executeSafely(
        challenge: Challenge,
        className: String,
        methodName: String,
        timeoutMillis: Long = DEFAULT_TIMEOUT_MILLIS
    ): List<Result> = try {
        withContext(Dispatchers.Default) {
            withTimeout(timeoutMillis) {
                runInterruptible { execute(challenge, className, methodName) }
            }
        }
    } catch (e: TimeoutCancellationException) {
        listOf(
            Result(
                challengeId = challenge.id,
                isSuccess = false,
                error = "Timed out after ${timeoutMillis / 1000}s"
            )
        )
    }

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
                    // Simulation solutions report "PASS"/"FAIL" on the first line, followed by details.
                    val isSuccess = outputString == testCase.expectedOutput ||
                        (testCase.expectedOutput == "PASS" && outputString.lineSequence().firstOrNull() == "PASS")
                    results.add(
                        Result(
                            challengeId = challenge.id,
                            isSuccess = isSuccess,
                            output = outputString
                        )
                    )
                } catch (e: InterruptedException) {
                    throw e
                } catch (e: Exception) {
                    val cause = e.cause ?: e
                    results.add(
                        Result(
                            challengeId = challenge.id,
                            isSuccess = false,
                            error = cause.message ?: cause.javaClass.simpleName
                        )
                    )
                }
            }
        } catch (e: InterruptedException) {
            throw e
        } catch (e: Exception) {
            results.add(engineError(challenge, e))
        } catch (e: LinkageError) {
            // Missing or stripped solution classes (for example under R8) surface as errors, not exceptions.
            results.add(engineError(challenge, e))
        }

        return results
    }

    private fun engineError(challenge: Challenge, e: Throwable) = Result(
        challengeId = challenge.id,
        isSuccess = false,
        error = "Engine error: ${e.message ?: e.javaClass.simpleName}"
    )

    private companion object {
        const val DEFAULT_TIMEOUT_MILLIS = 10_000L
    }
}
