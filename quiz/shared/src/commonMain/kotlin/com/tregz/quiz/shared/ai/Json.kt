package com.tregz.quiz.shared.ai

import kotlinx.serialization.json.Json

/**
 * Decodes AI output that may be wrapped in a markdown fence or surrounded by prose, and that may
 * carry extra keys. The JSON payload is taken from the first opening bracket to the last
 * matching closing bracket.
 */
inline fun <reified T> Json.decode(text: String): T {
    val lenient = Json(from = this) {
        ignoreUnknownKeys = true
        isLenient = true
    }
    return lenient.decodeFromString<T>(extractJson(text))
}

fun extractJson(text: String): String {
    val trimmed = text.trim()
    val objectStart = trimmed.indexOf('{')
    val arrayStart = trimmed.indexOf('[')
    val start = listOf(objectStart, arrayStart).filter { it >= 0 }.minOrNull() ?: return trimmed
    val closing = if (trimmed[start] == '{') '}' else ']'
    val end = trimmed.lastIndexOf(closing)
    return if (end > start) trimmed.substring(start, end + 1) else trimmed
}
