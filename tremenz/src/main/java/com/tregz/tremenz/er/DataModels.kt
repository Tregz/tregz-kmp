package com.tregz.tremenz.er

import android.net.Uri
import java.util.*
import androidx.core.net.toUri
import coil3.Bitmap

sealed class DataModels {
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

        override val uri: Uri? = sono?.toUri()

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
    ) : DataModels() {
        var poster: Uri? = null

        var bitmap: Bitmap? = null
        abstract val uri: Uri?
    }

    data class Section(override val genre: String, val icon: Int) : DataModels() {
        var isSelected: Boolean = false
        override val name: String
            get() = genre

        var count: Int = 0

        val total: Int
            get() = DataArrays.ITEMS.filter {
                it is Video && it.genre.equals(genre, ignoreCase = true)
            }.size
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
    ) : DataModels() {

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

        override val uri: Uri? = if (host != null) "$host?&raw=1".toUri() else uri(id, type)

        private fun uri(id: String, type: String): Uri =
            "https://www.dropbox.com/s/$id/$file.$type?&raw=1".toUri()

        override fun toString(): String = name.replaceFirstChar {
            if (it.isLowerCase()) it.titlecase(Locale.getDefault()) else it.toString()
        }
    }
}