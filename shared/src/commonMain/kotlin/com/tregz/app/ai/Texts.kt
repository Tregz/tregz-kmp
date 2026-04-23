package com.tregz.app.ai

import com.tregz.app.di.logging
import com.tregz.compose.ai.Translator
import com.tregz.app.io.cloud.Cloud
import com.tregz.compose.ai.Localized
import com.tregz.compose.ai.Strings
import com.tregz.compose.er.Trivia
import com.tregz.compose.di.language
import dev.shreyaspatil.ai.client.generativeai.type.ServerException
import dev.shreyaspatil.ai.client.generativeai.type.content
import io.ktor.client.network.sockets.SocketTimeoutException
import kotlinx.serialization.json.Json

class Texts : Translator {
    private val file = this::class.simpleName

    private val json by lazy { Json { ignoreUnknownKeys = true } }

    override suspend fun initialize() : Strings? {
        return try {
            Gemini.flash?.generateContent(content {
                text("Translate the values of this map of strings ${Strings.en}" +
                        " using language code: ${language.code}." +
                        " Format the response in json, starting it with '{', as an object," +
                        " where map keys are the serial name of the values translated.")
            })?.text?.let {
                val cleanJson = it.trim()
                    .removePrefix("```json")
                    .removePrefix("```")
                    .removeSuffix("```").trim()
                json.decodeFromString<Strings>(cleanJson)
            }
        } catch (ex: ServerException) {
            logging.log(file, ::initialize.name, ex.message)
            null
        } catch (ex: SocketTimeoutException) {
            logging.log(file, ::initialize.name, ex.message)
            null
        } catch (ex: Exception) {
            logging.log(file, ::initialize.name, ex.message)
            null
        }
    }

    override suspend fun localize(trivia: Trivia) {
        trivia.id?.let { id ->
            Translator.isTranslating = true
            localized(id,trivia.questions.map {
                Localized(it.inquiry, it.options)
            })?.let {
                trivia.translated = true
                trivia.questions = trivia.questions.zip(it) { question, translation ->
                    question.copy(inquiry = translation.inquiry, options = translation.options)
                }
            }
            Translator.isTranslating = false
        }
    }

    private suspend fun localized(id: String, questions: List<Localized>) : List<Localized>? {
        try {
            val encoded = Json.encodeToString(questions)
            Gemini.flash?.generateContent(content {
                text("Translate the values of this list of questions $encoded" +
                        " using language code: ${language.code}." +
                        " Format the response in json, starting it on the start of the array '['"
                )
            })?.text?.let {
                val cleanJson = it.trim().removePrefix("```json").removePrefix("```").removeSuffix("```").trim()
                val data = Json.decodeFromString<List<Localized>>(cleanJson)
                Cloud.localize(id, data)
                return data
            }
        } catch (ex: ServerException) {
            logging.log(file, ::localized.name, ex.message)
        } catch (ex: SocketTimeoutException) {
            logging.log(file, ::localized.name, ex.message)
        } catch (ex: Exception) {
            logging.log(file, ::localized.name, ex.message)
        }
        return null
    }
}
