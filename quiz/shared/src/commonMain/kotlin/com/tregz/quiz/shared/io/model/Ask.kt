package com.tregz.quiz.shared.io.model

import com.tregz.polyglot.ai.Gemini
import com.tregz.quiz.shared.ai.decode
import com.tregz.quiz.shared.di.logging
import com.tregz.quiz.shared.io.cloud.Cloud
import com.tregz.quiz.compose.ai.Localized
import com.tregz.quiz.compose.di.language
import com.tregz.quiz.compose.io.model.Ask
import dev.shreyaspatil.ai.client.generativeai.type.content
import kotlinx.coroutines.CancellationException
import kotlinx.serialization.json.Json

private const val OPTION_COUNT = 4

/** A question the app can show: a real inquiry and exactly four distinct, non-blank options. */
fun Ask.isValid(): Boolean =
    inquiry.isNotBlank() &&
        options.size == OPTION_COUNT &&
        options.all { it.isNotBlank() } &&
        options.toSet().size == options.size

/** A translation that can replace [original]: non-blank and with the same number of options. */
fun Localized.matches(original: Ask): Boolean =
    inquiry.isNotBlank() &&
        options.size == original.options.size &&
        options.all { it.isNotBlank() }

/**
 * Applies [translations] by position. A question without a usable translation keeps its original
 * text, so a short or malformed translation list never deletes questions.
 */
fun List<Ask>.withTranslations(translations: List<Localized>): List<Ask> =
    mapIndexed { index, question ->
        translations.getOrNull(index)?.takeIf { it.matches(question) }?.let {
            question.copy(inquiry = it.inquiry, options = it.options)
        } ?: question
    }

suspend fun Ask.localize(id: String) : Localized {
    try {
        val encoded = Json.encodeToString(Localized(inquiry, options))
        Gemini.flash?.generateContent(content {
            text("Translate the values of this question $encoded" +
                    " using language code: ${language.code}." +
                    " Format the response in json, starting with '{'."
            )
        })?.text?.let {
            val data = Json.decode<Localized>(it)
            if (data.matches(this)) {
                Cloud.exam.localize(id, data)
                return data
            }
            logging.debug(Ask::class.simpleName, ::localize.name, "Discarded malformed translation")
        }
    } catch (ex: CancellationException) {
        throw ex
    } catch (ex: Exception) {
        logging.debug(Ask::class.simpleName, ::localize.name, ex.message)
    }
    return Localized(inquiry, options)
}
