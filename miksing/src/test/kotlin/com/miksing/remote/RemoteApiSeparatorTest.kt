package com.miksing.remote

import com.miksing.SeparationMode
import com.miksing.SeparationResult
import io.ktor.client.*
import io.ktor.client.engine.mock.*
import io.ktor.client.plugins.contentnegotiation.*
import io.ktor.http.*
import io.ktor.serialization.kotlinx.json.*
import kotlinx.coroutines.test.runTest
import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test

class RemoteApiSeparatorTest {

    @Test
    fun testDirectAudioBinaryResponse() = runTest {
        val mockAudioBytes = byteArrayOf(1, 2, 3, 4, 5)
        
        // Setup Ktor MockEngine to respond with the audio bytes directly
        val mockEngine = MockEngine { request ->
            assertEquals(HttpMethod.Post, request.method)
            assertEquals("https://api.miksing.com/separate", request.url.toString())
            
            respond(
                content = mockAudioBytes,
                status = HttpStatusCode.OK,
                headers = headersOf(HttpHeaders.ContentType, "audio/wav")
            )
        }

        val client = HttpClient(mockEngine)
        val separator = RemoteApiSeparator(client, "https://api.miksing.com/separate")

        val result = separator.separate(byteArrayOf(10, 20), SeparationMode.VOCALS)
        
        assertTrue(result is SeparationResult.Success)
        val vocalsBytes = (result as SeparationResult.Success).vocals
        assertTrue(vocalsBytes != null)
        assertTrue("Output bytes do not match mock data", mockAudioBytes.contentEquals(vocalsBytes))
    }

    @Test
    fun testJsonResponseWithUrlDownloads() = runTest {
        val mockVocalBytes = byteArrayOf(9, 8, 7, 6)
        
        // Setup Ktor MockEngine to handle the multipart post (returning JSON)
        // and the subsequent GET request (downloading the file)
        val mockEngine = MockEngine { request ->
            if (request.method == HttpMethod.Post) {
                assertEquals("https://api.miksing.com/separate", request.url.toString())
                respond(
                    content = """{
                        "success": true,
                        "vocalUrl": "https://downloads.miksing.com/vocals.wav",
                        "instrumentalUrl": "https://downloads.miksing.com/instrumental.wav"
                    }""".trimIndent(),
                    status = HttpStatusCode.OK,
                    headers = headersOf(HttpHeaders.ContentType, "application/json")
                )
            } else if (request.method == HttpMethod.Get && request.url.toString() == "https://downloads.miksing.com/vocals.wav") {
                respond(
                    content = mockVocalBytes,
                    status = HttpStatusCode.OK,
                    headers = headersOf(HttpHeaders.ContentType, "audio/wav")
                )
            } else {
                respondError(HttpStatusCode.NotFound)
            }
        }

        val client = HttpClient(mockEngine) {
            install(ContentNegotiation) {
                json()
            }
        }
        val separator = RemoteApiSeparator(client, "https://api.miksing.com/separate", "my-api-key")

        val result = separator.separate(byteArrayOf(50, 60), SeparationMode.VOCALS)
        
        assertTrue(result is SeparationResult.Success)
        val vocalsBytes = (result as SeparationResult.Success).vocals
        assertTrue(vocalsBytes != null)
        assertTrue("Failed to follow JSON download link and retrieve correct audio bytes", mockVocalBytes.contentEquals(vocalsBytes))
    }

    private fun jsonClient(body: String, status: HttpStatusCode = HttpStatusCode.OK) = HttpClient(
        MockEngine {
            respond(body, status, headersOf(HttpHeaders.ContentType, "application/json"))
        }
    )

    @Test
    fun testResponseIgnoresUnknownKeys() {
        val response = RemoteResponse.parse(
            """{"success":true,"vocalUrl":"https://x/v.wav","jobId":"abc","progress":{"pct":100}}"""
        )
        assertTrue(response.success)
        assertEquals("https://x/v.wav", response.vocalUrl)
        assertEquals(null, response.instrumentalUrl)
    }

    @Test
    fun testApiErrorBecomesFailure() = runTest {
        val separator = RemoteApiSeparator(
            jsonClient("""{"success":false,"error":"quota exceeded"}"""), "https://api.miksing.com/separate"
        )
        val result = separator.separate(byteArrayOf(1), SeparationMode.VOCALS)
        assertTrue(result is SeparationResult.Failure)
        assertTrue((result as SeparationResult.Failure).error.message!!.contains("quota exceeded"))
    }

    @Test
    fun testMissingUrlForRequestedModeBecomesFailure() = runTest {
        val separator = RemoteApiSeparator(
            jsonClient("""{"success":true,"vocalUrl":"https://x/v.wav"}"""), "https://api.miksing.com/separate"
        )
        val result = separator.separate(byteArrayOf(1), SeparationMode.INSTRUMENTAL)
        assertTrue(result is SeparationResult.Failure)
    }
}
