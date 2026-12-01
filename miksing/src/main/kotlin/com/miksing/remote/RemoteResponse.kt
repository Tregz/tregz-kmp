package com.miksing.remote

import kotlinx.serialization.Serializable
import kotlinx.serialization.json.Json

/**
 * The JSON body a separation service may answer with instead of raw audio: links to the finished
 * stems, or an [error]. Unknown keys are ignored so the service can add fields without breaking
 * older clients; renaming one of these properties breaks the contract and fails `RemoteApiSeparatorTest`.
 */
@Serializable
internal data class RemoteResponse(
    val success: Boolean,
    val vocalUrl: String? = null,
    val instrumentalUrl: String? = null,
    val error: String? = null
) {
    companion object {
        private val json = Json { ignoreUnknownKeys = true }

        fun parse(body: String): RemoteResponse = json.decodeFromString(serializer(), body)
    }
}
