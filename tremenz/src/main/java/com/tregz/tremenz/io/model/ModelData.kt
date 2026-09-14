package com.tregz.tremenz.io.model

import java.util.*

sealed class ModelData {
    abstract val name: String
    abstract val genre: String?

    data class Audio(
        override val id: String,
        override val name: String,
        override val path: String,
        val sono: String?,
        override val type: String,
        override val year: Long,
        override val list: MutableList<Track> = mutableListOf()
    ) : Media(id, name, path, type, year, list) {
        override val genre: String = path

        override val mediaUrl: String? = sono

        override fun toString(): String = name.replaceFirstChar {
            if (it.isLowerCase()) it.titlecase(Locale.getDefault()) else it.toString()
        }
    }

    abstract class Media(
        open val id: String,
        override val name: String,
        open val path: String,
        open val type: String,
        open val year: Long,
        open val list: MutableList<Track> = mutableListOf()
    ) : ModelData() {
        var posterUrl: String? = null
        abstract val mediaUrl: String?
    }

    data class Section(override val genre: String, val icon: Int) : ModelData() {
        var isSelected: Boolean = false
        override val name: String
            get() = genre

        var count: Int = 0

        val total: Int
            get() = ModelRepository.ITEMS.filter {
                it is Video && it.genre.equals(genre, ignoreCase = true)
            }.size
    }

    data class Song(
        override val id: String,
        val artist: String,
        val featuring: String? = null,
        val mixedBy: String? = null,
        override val name: String,
        override val genre: String? = null,
        override val year: Long = 0L,
        val releasedAt: Long? = null,
        override val list: MutableList<Track> = mutableListOf()
    ) : Media(id, name, "youtube", "youtube", year, list) {
        init {
            posterUrl = "https://img.youtube.com/vi/$id/hqdefault.jpg"
        }

        val author: String = "$artist${if (!featuring.isNullOrBlank()) " ft $featuring" else ""}"

        override val mediaUrl: String = "https://www.youtube.com/watch?v=$id"

        override fun toString(): String = "$author - $name"
    }

    data class Track(
        val id: String,
        val artist: String,
        val cut: String?,
        val edition: String?,
        val featuring: String?,
        val mix: String?,
        val title: String,
        override val genre: String? = null
    ) : ModelData() {

        val author: String = "$artist${if (featuring != null) " ft $featuring" else ""}"
        override val name: String
            get() {
                val edit = if (edition != null) "${if (mix != null) " " else ""} $edition" else ""
                val version = if (mix != null || edition != null) " (${mix ?: ""}$edit)" else ""
                val visual = if (cut != null) " ($cut)" else ""
                return "$title$version$visual"
            }

        override fun toString(): String {
            return "$id $author - $name"
        }
    }

    data class Video(
        override val id: String,
        val host: String?,
        override val name: String,
        override val path: String,
        override val type: String,
        override val year: Long,
        override val list: MutableList<Track> = mutableListOf()
    ) : Media(id, name, path, type, year, list) {
        override val genre: String = path
        val file: String = "${year}_$name"

        override val mediaUrl: String? = if (host != null) "$host?&raw=1" else url(id, type)

        private fun url(id: String, type: String): String =
            "https://www.dropbox.com/s/$id/$file.$type?&raw=1"

        override fun toString(): String = name.replaceFirstChar {
            if (it.isLowerCase()) it.titlecase(Locale.getDefault()) else it.toString()
        }
    }
}
