package com.tregz.quiz.compose.ai

import com.tregz.quiz.compose.io.model.Ask
import com.tregz.quiz.compose.io.Response
import com.tregz.quiz.compose.io.model.Trivia
import com.tregz.quiz.compose.io.model.User

/** Verdict on a subject proposed for a new quiz. */
sealed interface SubjectAssessment {
    data class Valid(val formatted: String) : SubjectAssessment
    data class Covered(val alike: String) : SubjectAssessment
    data class Unqualified(val reason: String) : SubjectAssessment
}

interface Creator {
    suspend fun append(trivia: Trivia): Ask?
    suspend fun evaluate(subject: String, catalog: Map<String, List<String>>): SubjectAssessment
    suspend fun generate(subject: String, user: () -> User) : Trivia?
    suspend fun submit(subject: String) : Response<String>
}
