package com.tregz.quiz.shared.ai

import com.tregz.polyglot.ai.PolyglotTranslator
import com.tregz.quiz.compose.ai.Strings
import com.tregz.quiz.compose.ai.Translator
import com.tregz.quiz.compose.di.language
import com.tregz.quiz.compose.io.model.Trivia
import com.tregz.quiz.shared.di.logging
import com.tregz.quiz.shared.io.model.localize
import kotlinx.coroutines.CancellationException
import kotlinx.serialization.json.Json
import kotlinx.serialization.json.JsonObject
import kotlinx.serialization.json.JsonPrimitive

class Texts : Translator {
    private val file = this::class.simpleName

    private val json by lazy { Json { ignoreUnknownKeys = true } }

    override suspend fun generate(): Strings? {
        return try {
            val translated = PolyglotTranslator.default.translate(Strings.en, language.code)
                ?: return null
            val obj = JsonObject(translated.mapValues { JsonPrimitive(it.value) })
            json.decodeFromJsonElement(Strings.serializer(), obj)
        } catch (ex: CancellationException) {
            throw ex
        } catch (ex: Throwable) {
            logging.debug(file, ::generate.name, ex.message)
            null
        }
    }

    override suspend fun localize(trivia: Trivia) {
        trivia.localize()
    }
}

