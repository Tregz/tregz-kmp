package com.tregz.app.ai

import com.tregz.app.di.logging
import com.tregz.compose.ai.Creator
import com.tregz.compose.io.Response
import com.tregz.compose.er.Trivia
import com.tregz.compose.er.User
import dev.shreyaspatil.ai.client.generativeai.type.content
import kotlinx.serialization.json.Json

class Subjects : Creator {
    private val file = this::class.simpleName

    override suspend fun initialize(subject: String, user: () -> User) : Trivia? {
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
                Trivia(subject, Json.Default.decodeFromString(it), user)
            }
        } catch (ex: Throwable) {
            logging.log(file, ::initialize.name, ex.message)
            null
        }
    }

    override suspend fun submit(subject: String) : Response<String> {
        return try {
            logging.log(file, ::submit.name, "Subject: $subject")
            Gemini.flash?.generateContent(content {
                text("Format subject '$subject' to be a valid proper noun," +
                        " starting with a capital letter. If the subject is 'the Beatles band'," +
                        " return 'The Beatles' without quotes.")
            })?.text?.let {
                Response(it)
            } ?: Response(exception = Exception("AI error"))
        } catch (ex: Throwable) {
            logging.log(file, ::initialize.name, ex.message)
            // TODO Response(subject) if AI is busy
            Response(throwable = ex)
        }
    }

    companion object {
        const val TOTAL = 100
    }
}