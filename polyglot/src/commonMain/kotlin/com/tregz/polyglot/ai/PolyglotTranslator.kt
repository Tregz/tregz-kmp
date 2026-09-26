package com.tregz.polyglot.ai

import dev.shreyaspatil.ai.client.generativeai.type.content
import kotlinx.serialization.json.Json
import kotlinx.serialization.json.JsonObject
import kotlinx.serialization.json.JsonPrimitive

interface PolyglotTranslator {
    suspend fun translate(strings: Map<String, String>, targetLanguage: String): Map<String, String>?

    companion object {
        val default: PolyglotTranslator by lazy { PolyglotGeminiTranslator() }
    }
}

class PolyglotGeminiTranslator : PolyglotTranslator {
    private val json = Json { ignoreUnknownKeys = true }

    override suspend fun translate(
        strings: Map<String, String>,
        targetLanguage: String
    ): Map<String, String>? {
        if (strings.isEmpty()) return emptyMap()
        val flash = Gemini.flash ?: run {
            println("[Polyglot] Gemini.flash is null! Check Secrets.GEMINI_API_KEY")
            return null
        }

        val prompt = buildString {
            append("Translate the values of the following JSON key-value map into language code '$targetLanguage'. ")
            append("Do not modify the keys. Keep placeholders, symbols, and formatting intact. ")
            append("Return ONLY a valid JSON object starting with '{' and ending with '}':\n")
            append(json.encodeToString(JsonObject.serializer(), JsonObject(strings.mapValues { JsonPrimitive(it.value) })))
        }

        return try {
            val response = flash.generateContent(content { text(prompt) })
            val raw = response.text ?: return null
            val jsonStart = raw.indexOf('{')
            val jsonEnd = raw.lastIndexOf('}')
            if (jsonStart == -1 || jsonEnd == -1 || jsonEnd <= jsonStart) return null
            val cleanJson = raw.substring(jsonStart, jsonEnd + 1)
            json.decodeFromString<Map<String, String>>(cleanJson)
        } catch (ex: Throwable) {
            println("[Polyglot] Gemini generation error: ${ex.message}")
            null
        }
    }
}
