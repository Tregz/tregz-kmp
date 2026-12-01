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
        private var cachedPlaceholders: Set<String>? = null

        private suspend fun read(path: String): Map<String, List<String>> =
            Json.decodeFromString(Res.readBytes(path).decodeToString())

        /** The catalog shown in the picker: every topic except the placeholders. */
        suspend fun seeds(): Map<String, List<String>> {
            cachedSeeds?.let { return it }
            return runCatching {
                val hidden = placeholders()
                val shown = read(CATALOG).mapValues { (_, names) -> names.filterNot { it in hidden } }
                cachedSeeds = shown
                shown
            }.getOrDefault(emptyMap())
        }

        /**
         * Catalog topics whose quiz is still a template placeholder, hidden until authored for real.
         * Subjects outside the catalog (quizzes players created) are never placeholders. Empty when
         * the allow-list cannot be read, so the whole catalog shows rather than none of it.
         */
        suspend fun placeholders(): Set<String> {
            cachedPlaceholders?.let { return it }
            return runCatching {
                val authentic = read(AUTHENTIC).values.flatten().toSet()
                val hidden = read(CATALOG).values.flatten().filterNot { it in authentic }.toSet()
                cachedPlaceholders = hidden
                hidden
            }.getOrDefault(emptySet())
        }

        private const val CATALOG = "files/catalog.json"
        private const val AUTHENTIC = "files/authentic.json"
    }
}
