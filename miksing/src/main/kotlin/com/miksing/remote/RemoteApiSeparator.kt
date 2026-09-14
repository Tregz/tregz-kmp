package com.miksing.remote

import com.miksing.AudioSeparator
import com.miksing.SeparationMode
import com.miksing.SeparationResult
import com.miksing.SeparationProgress
import io.ktor.client.*
import io.ktor.client.call.*
import io.ktor.client.plugins.*
import io.ktor.client.request.*
import io.ktor.client.request.forms.*
import io.ktor.client.statement.*
import io.ktor.http.*
import kotlinx.coroutines.DelicateCoroutinesApi
import kotlinx.coroutines.GlobalScope
import kotlinx.coroutines.launch
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.flow
import kotlinx.serialization.Serializable
import kotlinx.serialization.json.Json

/**
 * Remote API implementation of [AudioSeparator] that uploads audio data
 * to a cloud service (e.g. Demucs/Spleeter API) and downloads the result.
 */
class RemoteApiSeparator(
    private val client: HttpClient,
    private val apiUrl: String,
    private val apiKey: String? = null
) : AudioSeparator {

    @Serializable
    private data class SeparationResponse(
        val success: Boolean,
        val vocalUrl: String? = null,
        val instrumentalUrl: String? = null,
        val error: String? = null
    )

    override suspend fun separate(
        audioData: ByteArray,
        mode: SeparationMode
    ): SeparationResult {
        return try {
            val response = uploadAndProcess(audioData, mode)
            SeparationResult.Success(
                stems = mapOf(mode to response),
                sampleRate = 44100, // Standard output sample rate
                channels = 2
            )
        } catch (e: Throwable) {
            SeparationResult.Failure(e)
        }
    }

    override fun separateWithProgress(
        audioData: ByteArray,
        mode: SeparationMode
    ): Flow<SeparationProgress> = flow {
        emit(SeparationProgress.Working(0f))
        try {
            emit(SeparationProgress.Working(10f)) // Starting upload process
            
            val responseBytes = uploadAndProcess(audioData, mode) { progress ->
                // Map upload progress (0.0 to 1.0) to 10% - 90% range
                emit(SeparationProgress.Working(10f + (progress * 80f)))
            }
            
            emit(SeparationProgress.Working(100f))
            emit(
                SeparationProgress.Done(
                    SeparationResult.Success(
                        stems = mapOf(mode to responseBytes),
                        sampleRate = 44100,
                        channels = 2
                    )
                )
            )
        } catch (e: Throwable) {
            emit(SeparationProgress.Error(e))
        }
    }

    private suspend fun uploadAndProcess(
        audioData: ByteArray,
        mode: SeparationMode,
        onUploadProgress: (suspend (Float) -> Unit)? = null
    ): ByteArray {
        val httpResponse: HttpResponse = client.post(apiUrl) {
            if (apiKey != null) {
                header("Authorization", "Bearer $apiKey")
            }
            
            if (onUploadProgress != null) {
                onUpload { bytesSent, totalBytes ->
                    val total = totalBytes
                    if (total != null && total > 0) {
                        val progress = bytesSent.toFloat() / total
                        @OptIn(DelicateCoroutinesApi::class)
                        GlobalScope.launch {
                            onUploadProgress(progress)
                        }
                    }
                }
            }

            setBody(MultiPartFormDataContent(
                formData {
                    append("mode", mode.name.lowercase())
                    append("file", audioData, Headers.build {
                        append(HttpHeaders.ContentType, "audio/wav")
                        append(HttpHeaders.ContentDisposition, "filename=\"input.wav\"")
                    })
                }
            ))
        }

        if (!httpResponse.status.isSuccess()) {
            throw IllegalStateException("Server returned error: ${httpResponse.status} - ${httpResponse.bodyAsText()}")
        }

        val contentType = httpResponse.contentType()
        return if (contentType?.match(ContentType.Application.Json) == true) {
            val jsonText = httpResponse.bodyAsText()
            val result = Json { ignoreUnknownKeys = true }.decodeFromString<SeparationResponse>(jsonText)
            
            if (!result.success || result.error != null) {
                throw IllegalStateException("API error: ${result.error ?: "Unknown error"}")
            }

            val downloadUrl = when (mode) {
                SeparationMode.VOCALS -> result.vocalUrl
                SeparationMode.INSTRUMENTAL -> result.instrumentalUrl
            } ?: throw IllegalStateException("Expected URL for $mode, but none was returned by server")

            val fileResponse: HttpResponse = client.get(downloadUrl) {
                if (apiKey != null) {
                    header("Authorization", "Bearer $apiKey")
                }
            }
            if (!fileResponse.status.isSuccess()) {
                throw IllegalStateException("Failed to download stem from $downloadUrl")
            }
            fileResponse.body()
        } else {
            httpResponse.body()
        }
    }
}
