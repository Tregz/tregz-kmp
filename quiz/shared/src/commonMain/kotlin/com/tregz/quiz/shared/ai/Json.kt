package com.tregz.quiz.shared.ai

import kotlinx.serialization.json.Json

inline fun <reified T> Json.decode(text: String) : T {
    val clean = text.trim().removePrefix("```json").removePrefix("```").removeSuffix("```").trim()
    return Json.decodeFromString<T>(clean)
}