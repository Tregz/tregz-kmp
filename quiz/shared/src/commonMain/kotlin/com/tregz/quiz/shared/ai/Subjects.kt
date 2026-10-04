package com.tregz.quiz.shared.ai

import com.tregz.polyglot.ai.Gemini
import com.tregz.quiz.shared.di.logging
import com.tregz.quiz.compose.ai.Creator
import com.tregz.quiz.compose.io.model.Ask
import com.tregz.quiz.compose.io.Response
import com.tregz.quiz.compose.io.model.Trivia
import com.tregz.quiz.compose.io.model.User
import dev.shreyaspatil.ai.client.generativeai.type.content
import kotlinx.serialization.json.Json

class Subjects : Creator {
    private val file = this::class.simpleName
    
    override suspend fun append(trivia: Trivia): Ask? {
        return try {
            Gemini.flash?.generateContent(content {
                text("Ask me 1 additional question about ${trivia.name}," +
                        " different from these: ${trivia.questions.map { it.inquiry }}." +
                        " Provide the right answer and 3 probable but false answers." +
                        " When an answer is a name, do not end it with a dot." +
                        " Format the response in json, starting with '{'." +
                        " The serial named for a question is 'inquiry'." +
                        " The serial named for the list of answers is 'options'," +
                        " where the right one is first.")
            })?.text?.let {
                Json.decode<Ask>(it)
            }
        } catch (ex: Throwable) {
            logging.debug(file, ::append.name, ex.message)
            null
        }
    }

    override suspend fun generate(subject: String, user: () -> User) : Trivia? {
        return try {
            Gemini.flash?.generateContent(content {
                text("Ask me $TOTAL questions about ${subject}." +
                        " For each question, provide the right answer " +
                        " and 3 probable but false answers." +
                        " When an answer is a name, do not end it with a dot." +
                        " Format the response in json, starting it on the start of the array '['" +
                        " The serial named for a question is 'inquiry'." +
                        " The serial named for the list of answers is 'options'," +
                        " where the right one is first." +
                        " Validate that the response contains $TOTAL questions.")
            })?.text?.let {
                Trivia(subject, Json.decode(it), user)
            }
        } catch (ex: Throwable) {
            logging.debug(file, ::generate.name, ex.message)
            null
        }
    }

    override suspend fun submit(subject: String) : Response<String> {
        return try {
            logging.debug(file, ::submit.name, "Subject: $subject")
            Gemini.flash?.generateContent(content {
                text("Format subject '$subject' to be a valid proper noun," +
                        " starting with a capital letter. If the subject is 'the Beatles band'," +
                        " return 'The Beatles' without quotes.")
            })?.text?.let {
                Response(it)
            } ?: Response(exception = Exception("AI error"))
        } catch (ex: Throwable) {
            logging.debug(file, ::generate.name, ex.message)
            // TODO Response(subject) if AI is busy
            Response(throwable = ex)
        }
    }

    companion object {
        const val TOTAL = 100
    }
}