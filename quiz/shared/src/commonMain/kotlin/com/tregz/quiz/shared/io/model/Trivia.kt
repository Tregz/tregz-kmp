package com.tregz.quiz.shared.io.model

import com.tregz.polyglot.ai.Gemini
import com.tregz.quiz.shared.ai.decode
import com.tregz.quiz.shared.di.logging
import com.tregz.quiz.shared.io.cloud.Cloud
import com.tregz.quiz.compose.ai.Localized
import com.tregz.quiz.compose.ai.Translator
import com.tregz.quiz.compose.di.language
import com.tregz.quiz.compose.io.model.Trivia
import dev.shreyaspatil.ai.client.generativeai.type.content
import kotlinx.coroutines.CancellationException
import kotlinx.serialization.json.Json

suspend fun Trivia.localize() {
    id?.let { id ->
        Translator.isTranslating = true
        try {
            localize(id, questions.map {
                Localized(it.inquiry, it.options)
            })?.let {
                var list = it
                val message = "Translated size: ${list.size}"
                logging.debug(Trivia::class.simpleName, ::localize.name, message)
                if (list.size == questions.size - 1)
                    questions.lastOrNull()?.let { last -> list = it + last.localize(id) }
                // Size mismatch keeps the originals for the missing positions instead of dropping them.
                translated = list.size >= questions.size
                questions = questions.withTranslations(list)
            }
        } finally {
            Translator.isTranslating = false
        }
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
            // Persist only a complete (or one short) list, never an arbitrary fragment.
            if (data.size !in (questions.size - 1)..questions.size) {
                logging.debug(Trivia::class.simpleName, ::localize.name, "Discarded ${data.size} of ${questions.size}")
                return null
            }
            Cloud.exam.localize(id, data)
            return data
        }
    } catch (ex: CancellationException) {
        throw ex
    } catch (ex: Exception) {
        logging.debug(Trivia::class.simpleName, ::localize.name, ex.message)
    }
    return null
}
