package com.tregz.tremenz.io.model

import kotlin.js.Date
import kotlin.js.Json
import kotlinx.browser.window
import kotlinx.coroutines.MainScope
import kotlinx.coroutines.await
import kotlinx.coroutines.launch

actual fun parseSongsJson(jsonString: String): List<ModelData.Song> {
    val root = JSON.parse<Json>(jsonString)
    val songObject = root["song"] as? Json ?: return emptyList()
    val loadedSongs = mutableListOf<ModelData.Song>()
    for (id in keysOf(songObject)) {
        val obj = songObject[id] as? Json ?: continue
        val featuring = obj["featuring"] as? String
        val mixedBy = obj["mixedBy"] as? String
        val genre = obj["genre"] as? String
        val releasedAt = (obj["releasedAt"] as? Number)?.toDouble()
        val year = if (releasedAt != null && releasedAt > 0) {
            Date(releasedAt).getUTCFullYear().toLong()
        } else 0L

        loadedSongs.add(
            ModelData.Song(
                id = id,
                artist = obj["artist"] as? String ?: "",
                featuring = featuring,
                mixedBy = mixedBy,
                name = obj["name"] as? String ?: "",
                genre = genre ?: (mixedBy?.let { "Mix: $it" } ?: "YouTube"),
                year = year,
                releasedAt = releasedAt?.toLong()
            )
        )
    }
    loadedSongs.sortBy { it.artist.lowercase() }
    return loadedSongs
}

private fun keysOf(json: Json): Array<String> =
    js("Object").keys(json).unsafeCast<Array<String>>()

fun ModelRepository.loadSongs() {
    if (SONGS.isNotEmpty()) {
        publishSongs()
        return
    }
    MainScope().launch {
        try {
            val response = window.fetch("miksing-export.json", js("{}")).await()
            val text = response.text().await()
            setSongs(parseSongsJson(text))
        } catch (e: Throwable) {
            console.error("Error loading miksing-export.json: ", e)
        }
    }
}
