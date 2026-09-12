package com.tregz.app.io.model

import com.tregz.app.ai.Gemini
import com.tregz.app.ai.decode
import com.tregz.app.di.logging
import com.tregz.app.io.cloud.Cloud
import com.tregz.compose.ai.Localized
import com.tregz.compose.di.language
import com.tregz.compose.io.model.Ask
import dev.shreyaspatil.ai.client.generativeai.type.ServerException
import dev.shreyaspatil.ai.client.generativeai.type.content
import io.ktor.client.network.sockets.SocketTimeoutException
import kotlinx.serialization.json.Json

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
            Cloud.exam.localize(id, data)
            return data
        }
    } catch (ex: ServerException) {
        logging.debug(Ask::class.simpleName, ::localize.name, ex.message)
    } catch (ex: SocketTimeoutException) {
        logging.debug(Ask::class.simpleName, ::localize.name, ex.message)
    } catch (ex: Exception) {
        logging.debug(Ask::class.simpleName, ::localize.name, ex.message)
    }
    return Localized(inquiry, options)
}