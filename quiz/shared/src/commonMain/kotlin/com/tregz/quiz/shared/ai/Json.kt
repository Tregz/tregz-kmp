package com.tregz.quiz.shared.ai

import kotlinx.serialization.json.Json

inline fun <reified T> Json.decode(text: String): T =
    decodeFromString<T>(text.trim().removeSurrounding("```json", "```").removeSurrounding("```").trim())