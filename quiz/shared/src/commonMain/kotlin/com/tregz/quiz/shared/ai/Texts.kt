package com.tregz.quiz.shared.ai

import com.tregz.quiz.shared.di.logging
import com.tregz.quiz.shared.io.model.localize
import com.tregz.quiz.compose.ai.Translator
import com.tregz.quiz.compose.ai.Strings
import com.tregz.quiz.compose.io.model.Trivia
import com.tregz.quiz.compose.di.language
import dev.shreyaspatil.ai.client.generativeai.type.ServerException
import dev.shreyaspatil.ai.client.generativeai.type.content
import io.ktor.client.network.sockets.SocketTimeoutException
import kotlinx.serialization.json.Json

class Texts : Translator {
    private val file = this::class.simpleName

    private val json by lazy { Json { ignoreUnknownKeys = true } }

    override suspend fun generate() : Strings? {
        return try {
            Gemini.flash?.generateContent(content {
                text("Translate the values of this map of strings ${Strings.en}" +
                        " using language code: ${language.code}." +
                        " Format the response in json, starting it with '{', as an object," +
                        " where map keys are the serial name of the values translated.")
            })?.text?.let {
                json.decode<Strings>(it)
            }
        } catch (ex: ServerException) {
            logging.debug(file, ::generate.name, ex.message)
            null
        } catch (ex: SocketTimeoutException) {
            logging.debug(file, ::generate.name, ex.message)
            null
        } catch (ex: Exception) {
            logging.debug(file, ::generate.name, ex.message)
            null
        }
    }

    override suspend fun localize(trivia: Trivia) {
        trivia.localize()
    }
}
