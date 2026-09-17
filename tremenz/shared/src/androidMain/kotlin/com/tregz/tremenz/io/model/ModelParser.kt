package com.tregz.tremenz.io.model

import android.content.Context
import android.util.Log
import org.json.JSONObject
import java.util.Calendar
import java.util.Locale
import java.util.TimeZone

private const val TAG = "ModelParser"

actual fun parseSongsJson(jsonString: String): List<ModelData.Song> {
    val root = JSONObject(jsonString)
    val songObject = root.optJSONObject("song") ?: return emptyList()
    val keys = songObject.keys()
    val loadedSongs = mutableListOf<ModelData.Song>()
    while (keys.hasNext()) {
        val id = keys.next()
        val obj = songObject.getJSONObject(id)
        val artist = obj.optString("artist", "")
        val name = obj.optString("name", "")
        val featuring = if (obj.has("featuring")) obj.optString("featuring") else null
        val mixedBy = if (obj.has("mixedBy")) obj.optString("mixedBy") else null
        val genre = if (obj.has("genre")) obj.optString("genre") else null
        val releasedAt = if (obj.has("releasedAt")) obj.optLong("releasedAt") else null
        val year = if (releasedAt != null && releasedAt > 0) {
            Calendar.getInstance(TimeZone.getTimeZone("UTC"))
                .apply { timeInMillis = releasedAt }
                .get(Calendar.YEAR)
                .toLong()
        } else 0L

        val song = ModelData.Song(
            id = id,
            artist = artist,
            featuring = featuring,
            mixedBy = mixedBy,
            name = name,
            genre = genre ?: (mixedBy?.let { "Mix: $it" } ?: "YouTube"),
            year = year,
            releasedAt = releasedAt
        )
        loadedSongs.add(song)
    }
    loadedSongs.sortBy { it.artist.lowercase(Locale.getDefault()) }
    return loadedSongs
}

/** Reads the bundled `miksing-export.json` asset into the repository, once per process. */
fun ModelRepository.loadSongs(context: Context) {
    if (SONGS.isNotEmpty()) {
        publishSongs()
        return
    }
    try {
        val jsonString = context.assets.open("miksing-export.json")
            .bufferedReader()
            .use { it.readText() }
        setSongs(parseSongsJson(jsonString))
    } catch (e: Exception) {
        Log.e(TAG, "Error loading miksing-export.json", e)
    }
}
