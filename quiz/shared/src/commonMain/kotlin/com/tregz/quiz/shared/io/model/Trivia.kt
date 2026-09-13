package com.tregz.quiz.shared.io.model

import com.tregz.quiz.shared.ai.Gemini
import com.tregz.quiz.shared.ai.decode
import com.tregz.quiz.shared.di.logging
import com.tregz.quiz.shared.io.cloud.Cloud
import com.tregz.quiz.compose.ai.Localized
import com.tregz.quiz.compose.ai.Translator
import com.tregz.quiz.compose.di.language
import com.tregz.quiz.compose.io.model.Trivia
import dev.shreyaspatil.ai.client.generativeai.type.ServerException
import dev.shreyaspatil.ai.client.generativeai.type.content
import io.ktor.client.network.sockets.SocketTimeoutException
import kotlinx.serialization.json.Json

suspend fun Trivia.localize() {
    id?.let { id ->
        Translator.isTranslating = true
        localize(id, questions.map {
            Localized(it.inquiry, it.options)
        })?.let {
            translated = true
            var list = it
            val message = "Translated size: ${list.size}"
            logging.debug(Trivia::class.simpleName, ::localize.name, message)
            if (list.size < questions.size)
                list = it.toMutableList().apply {
                    add(questions.last().localize(id))
                }.toList()
            questions = questions.zip(list) { question, translation ->
                question.copy(inquiry = translation.inquiry, options = translation.options)
            }
        }
        Translator.isTranslating = false
    }
}

private suspend fun localize(id: String, questions: List<Localized>) : List<Localized>? {
    try {
        val encoded = Json.encodeToString(questions)
        Gemini.flash?.generateContent(content {
            text("Translate the values of this list of questions $encoded" +
                    " using language code: ${language.code}." +
                    " Format the response in json, starting it on the start of the array '['"
            )
        })?.text?.let {
            val data = Json.decode<List<Localized>>(it)
            Cloud.exam.localize(id, data)
            return data
        }
    } catch (ex: ServerException) {
        logging.debug(Trivia::class.simpleName, ::localize.name, ex.message)
    } catch (ex: SocketTimeoutException) {
        logging.debug(Trivia::class.simpleName, ::localize.name, ex.message)
    } catch (ex: Exception) {
        logging.debug(Trivia::class.simpleName, ::localize.name, ex.message)
    }
    return null
}