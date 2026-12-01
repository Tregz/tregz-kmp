package com.miksing.remote

import com.miksing.AudioSeparator
import com.miksing.SeparationMode
import com.miksing.SeparationResult
import com.miksing.SeparationProgress
import com.miksing.dsp.DspWavReader
import io.ktor.client.*
import io.ktor.client.call.*
import io.ktor.client.plugins.*
import io.ktor.client.request.*
import io.ktor.client.request.forms.*
import io.ktor.client.statement.*
import io.ktor.http.*
import kotlinx.coroutines.CancellationException
import kotlinx.coroutines.coroutineScope
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.flow
import kotlinx.coroutines.launch
import kotlinx.coroutines.withTimeoutOrNull
import java.io.IOException

/**
 * Remote API implementation of [AudioSeparator] that uploads audio data
 * to a cloud service (e.g. Demucs/Spleeter API) and downloads the result.
 *
 * Security: [apiUrl] must be https. The bearer [apiKey] is sent only to the exact origin
 * (scheme, host, port) of [apiUrl]; a download link on any other origin is fetched anonymously.
 *
 * Callers should construct [client] with an engine that applies sensible connect and socket
 * timeouts; this class additionally bounds each phase with a wall-clock deadline.
 */
class RemoteApiSeparator(
    private val client: HttpClient,
    private val apiUrl: String,
    private val apiKey: String? = null
) : AudioSeparator {

    init {
        require(Url(apiUrl).protocol == URLProtocol.HTTPS) { "apiUrl must use https" }
    }

    override suspend fun separate(
        audioData: ByteArray,
        mode: SeparationMode
    ): SeparationResult {
        return try {
            val response = uploadAndProcess(audioData, mode)
            val (sampleRate, channels) = formatOf(response)
            SeparationResult.Success(
                stems = mapOf(mode to response),
                sampleRate = sampleRate,
                channels = channels
            )
        } catch (e: CancellationException) {
            throw e
        } catch (e: OutOfMemoryError) {
            SeparationResult.Failure(IllegalStateException("Separated audio is too large for this device", e))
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
            val (sampleRate, channels) = formatOf(responseBytes)
            emit(
                SeparationProgress.Done(
                    SeparationResult.Success(
                        stems = mapOf(mode to responseBytes),
                        sampleRate = sampleRate,
                        channels = channels
                    )
                )
            )
        } catch (e: CancellationException) {
            throw e
        } catch (e: OutOfMemoryError) {
            emit(SeparationProgress.Error(IllegalStateException("Separated audio is too large for this device", e)))
        } catch (e: Throwable) {
            emit(SeparationProgress.Error(e))
        }
    }

    private suspend fun uploadAndProcess(
        audioData: ByteArray,
        mode: SeparationMode,
        onUploadProgress: (suspend (Float) -> Unit)? = null
    ): ByteArray = coroutineScope {
        // Upload progress is conflated: ktor reports per chunk, only the latest value is relayed, in order.
        val progressState = MutableStateFlow(0f)
        val reporter = onUploadProgress?.let { report ->
            launch { progressState.collect { report(it) } }
        }

        val httpResponse: HttpResponse = try {
            withTimeoutOrNull(UPLOAD_TIMEOUT_MS) {
                client.post(apiUrl) {
                    if (apiKey != null) {
                        header(HttpHeaders.Authorization, "Bearer $apiKey")
                    }

                    if (onUploadProgress != null) {
                        onUpload { bytesSent, totalBytes ->
                            if (totalBytes != null && totalBytes > 0) {
                                progressState.value = bytesSent.toFloat() / totalBytes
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
            } ?: throw IOException("Separation request timed out")
        } finally {
            reporter?.cancel()
        }

        if (!httpResponse.status.isSuccess()) {
            throw IllegalStateException(
                "Server returned error ${httpResponse.status.value} ${httpResponse.status.description}: ${errorSnippet(httpResponse)}"
            )
        }

        val contentType = httpResponse.contentType()
        if (contentType?.match(ContentType.Application.Json) == true) {
            val declared = httpResponse.contentLength()
            if (declared != null && declared > MAX_JSON_BYTES) {
                throw IllegalStateException("Server JSON response too large ($declared bytes)")
            }
            val jsonText = httpResponse.bodyAsText()
            val result = RemoteResponse.parse(jsonText)
            
            if (!result.success || result.error != null) {
                throw IllegalStateException("API error: ${(result.error ?: "Unknown error").take(MAX_ERROR_CHARS)}")
            }

            val downloadUrl = when (mode) {
                SeparationMode.VOCALS -> result.vocalUrl
                SeparationMode.INSTRUMENTAL -> result.instrumentalUrl
            } ?: throw IllegalStateException("Expected URL for $mode, but none was returned by server")

            val target = Url(downloadUrl)
            if (target.protocol != URLProtocol.HTTPS) {
                throw IllegalStateException("Refusing non-https stem download link")
            }
            val sendKey = apiKey != null && sameOrigin(Url(apiUrl), target)

            val fileResponse: HttpResponse = withTimeoutOrNull(DOWNLOAD_TIMEOUT_MS) {
                client.get(downloadUrl) {
                    if (sendKey) {
                        header(HttpHeaders.Authorization, "Bearer $apiKey")
                    }
                }
            } ?: throw IOException("Stem download timed out")
            if (!fileResponse.status.isSuccess()) {
                // The link is deliberately not echoed: signed URLs carry credentials.
                throw IllegalStateException("Failed to download stem (HTTP ${fileResponse.status.value})")
            }
            readWav(fileResponse)
        } else {
            readWav(httpResponse)
        }
    }

    /**
     * Reads [response] as audio, refusing oversize bodies, HTML/text error pages and anything that
     * does not start with a RIFF/WAVE header.
     */
    private suspend fun readWav(response: HttpResponse): ByteArray {
        val type = response.contentType()
        if (type != null && type.contentType != "audio" && type.contentType != "application") {
            throw IllegalStateException("Unexpected response type $type; expected audio")
        }
        val declared = response.contentLength()
        if (declared != null && declared > MAX_STEM_BYTES) {
            throw IllegalStateException("Separated audio too large ($declared bytes)")
        }
        val bytes: ByteArray = response.body()
        if (bytes.size > MAX_STEM_BYTES) {
            throw IllegalStateException("Separated audio too large (${bytes.size} bytes)")
        }
        if (!looksLikeWav(bytes)) {
            throw IllegalStateException("Server did not return a WAV file")
        }
        return bytes
    }

    private suspend fun errorSnippet(response: HttpResponse): String {
        val declared = response.contentLength()
        if (declared != null && declared > MAX_ERROR_BODY_BYTES) return "(body omitted)"
        return try {
            response.bodyAsText().take(MAX_ERROR_CHARS)
        } catch (e: CancellationException) {
            throw e
        } catch (e: Exception) {
            ""
        }
    }

    private fun formatOf(wavBytes: ByteArray): Pair<Int, Int> = try {
        val layout = DspWavReader.parse(wavBytes)
        layout.sampleRate to layout.channels
    } catch (e: IllegalArgumentException) {
        DEFAULT_SAMPLE_RATE to DEFAULT_CHANNELS
    }

    private fun looksLikeWav(bytes: ByteArray): Boolean =
        bytes.size >= 12 && bytes.decodeToString(0, 4) == "RIFF" && bytes.decodeToString(8, 12) == "WAVE"

    private fun sameOrigin(a: Url, b: Url): Boolean =
        a.protocol == b.protocol && a.host.equals(b.host, ignoreCase = true) && a.port == b.port

    private companion object {
        const val UPLOAD_TIMEOUT_MS = 10 * 60 * 1000L
        const val DOWNLOAD_TIMEOUT_MS = 5 * 60 * 1000L
        const val MAX_STEM_BYTES = 256L * 1024 * 1024
        const val MAX_JSON_BYTES = 1L * 1024 * 1024
        const val MAX_ERROR_BODY_BYTES = 64L * 1024
        const val MAX_ERROR_CHARS = 200
        const val DEFAULT_SAMPLE_RATE = 44100
        const val DEFAULT_CHANNELS = 2
    }
}
