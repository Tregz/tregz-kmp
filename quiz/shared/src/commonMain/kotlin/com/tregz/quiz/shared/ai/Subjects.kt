package com.tregz.quiz.shared.ai

import com.tregz.polyglot.ai.Gemini
import com.tregz.quiz.shared.di.logging
import com.tregz.quiz.shared.io.model.isValid
import com.tregz.quiz.compose.ai.Creator
import com.tregz.quiz.compose.io.model.Ask
import com.tregz.quiz.compose.io.Response
import com.tregz.quiz.compose.io.model.Trivia
import com.tregz.quiz.compose.io.model.User
import dev.shreyaspatil.ai.client.generativeai.type.content
import kotlinx.coroutines.CancellationException
import kotlinx.serialization.json.Json

class Subjects : Creator {
    private val file = this::class.simpleName
    
    override suspend fun append(trivia: Trivia): Ask? {
        return try {
            Gemini.flash?.generateContent(content {
                text("Ask me 1 additional question about ${trivia.name.take(MAX_SUBJECT)}," +
                        " different from these: ${exclusions(trivia)}." +
                        " Provide the right answer and 3 probable but false answers." +
                        " When an answer is a name, do not end it with a dot." +
                        " Format the response in json, starting with '{'." +
                        " The serial named for a question is 'inquiry'." +
                        " The serial named for the list of answers is 'options'," +
                        " where the right one is first.")
            })?.text?.let {
                Json.decode<Ask>(it).takeIf { ask -> ask.isValid() }
            }
        } catch (ex: CancellationException) {
            throw ex
        } catch (ex: Throwable) {
            logging.debug(file, ::append.name, ex.message)
            null
        }
    }

    override suspend fun generate(subject: String, user: () -> User) : Trivia? {
        return try {
            Gemini.flash?.generateContent(content {
                text("Ask me $TOTAL questions about ${subject.trim().take(MAX_SUBJECT)}." +
                        " For each question, provide the right answer " +
                        " and 3 probable but false answers." +
                        " When an answer is a name, do not end it with a dot." +
                        " Format the response in json, starting it on the start of the array '['" +
                        " The serial named for a question is 'inquiry'." +
                        " The serial named for the list of answers is 'options'," +
                        " where the right one is first." +
                        " Validate that the response contains $TOTAL questions.")
            })?.text?.let {
                val asked = Json.decode<List<Ask>>(it)
                // Only well-formed questions reach the shared bank; a short or empty batch is rejected.
                val valid = asked.filter { ask -> ask.isValid() }
                    .distinctBy { ask -> ask.inquiry }
                    .take(TOTAL)
                if (valid.size < MIN_QUESTIONS) {
                    logging.debug(file, ::generate.name, "Rejected ${valid.size} of ${asked.size} questions")
                    null
                } else Trivia(subject, valid, user)
            }
        } catch (ex: CancellationException) {
            throw ex
        } catch (ex: Throwable) {
            logging.debug(file, ::generate.name, ex.message)
            null
        }
    }

    override suspend fun submit(subject: String) : Response<String> {
        return try {
            logging.debug(file, ::submit.name, "Subject: $subject")
            val capped = subject.trim().take(MAX_SUBJECT)
            Gemini.flash?.generateContent(content {
                text("Format subject '$capped' to be a valid proper noun," +
                        " starting with a capital letter. If the subject is 'the Beatles band'," +
                        " return 'The Beatles' without quotes.")
            })?.text?.trim()?.removeSurrounding("\"")?.trim()?.take(MAX_SUBJECT)
                ?.takeIf { it.isNotEmpty() && '\n' !in it }
                ?.let { Response(it) }
                ?: Response(exception = Exception("AI error"))
        } catch (ex: CancellationException) {
            throw ex
        } catch (ex: Throwable) {
            logging.debug(file, ::submit.name, ex.message)
            // TODO Response(subject) if AI is busy
            Response(throwable = ex)
        }
    }

    private fun exclusions(trivia: Trivia): List<String> =
        trivia.questions.takeLast(MAX_EXCLUSIONS).map { it.inquiry.take(MAX_INQUIRY) }

    companion object {
        const val TOTAL = 100
        private const val MIN_QUESTIONS = 10
        private const val MAX_SUBJECT = 64
        private const val MAX_EXCLUSIONS = 50
        private const val MAX_INQUIRY = 120
    }
}