package com.tregz.quiz.compose.io.model

import kotlinx.serialization.json.Json
import tregz.quiz.compose.generated.resources.Res

enum class Category(val id: String, val icon: String, val en: String, val fr: String) {
    Geography("geography", "🌍", "Geography", "Géographie"),
    Science("science", "🔬", "Science", "Sciences"),
    History("history", "🏛️", "History", "Histoire"),
    Music("music", "🎵", "Music", "Musique"),
    Cinema("cinema", "🎬", "Cinema", "Cinéma"),
    Literature("literature", "📚", "Literature", "Littérature"),
    PopCulture("pop-culture", "🎮", "Pop Culture", "Culture Pop");

    fun label(isFr: Boolean): String = "$icon ${if (isFr) fr else en}"
    fun displayName(isFr: Boolean): String = if (isFr) fr else en

    companion object {
        val all: List<Category> get() = entries
        fun fromId(id: String): Category? = entries.firstOrNull { it.id.equals(id, ignoreCase = true) }
        fun labelFor(id: String, isFr: Boolean): String = fromId(id)?.label(isFr) ?: id.replaceFirstChar { it.uppercase() }

        private var cachedSeeds: Map<String, List<String>>? = null

        suspend fun seeds(): Map<String, List<String>> {
            cachedSeeds?.let { return it }
            return runCatching {
                val bytes = Res.readBytes("files/catalog.json")
                val decoded = Json.decodeFromString<Map<String, List<String>>>(bytes.decodeToString())
                cachedSeeds = decoded
                decoded
            }.getOrDefault(emptyMap())
        }
    }
}
