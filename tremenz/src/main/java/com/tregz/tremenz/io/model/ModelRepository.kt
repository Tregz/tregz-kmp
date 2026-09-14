package com.tregz.tremenz.io.model

import android.content.Context
import android.util.Log
import androidx.lifecycle.MutableLiveData
import com.google.firebase.Firebase
import com.google.firebase.storage.storage
import com.tregz.tremenz.R
import com.tregz.tremenz.io.cloud.FirebaseCloud
import org.json.JSONObject
import java.util.Calendar
import java.util.Locale
import java.util.TimeZone

object ModelRepository {

    val APERO = ModelData.Section(
        FirebaseCloud.Path.APERO.toString(),
        R.drawable.ic_wine)
    val BISTRO = ModelData.Section(
        FirebaseCloud.Path.BISTRO.toString(),
        R.drawable.ic_beer)
    val CLUB = ModelData.Section(
        FirebaseCloud.Path.CLUB.toString(),
        R.drawable.ic_cocktail)

    val ITEMS: MutableList<ModelData> = emptyList<ModelData>().toMutableList()

    val LIVE = MutableLiveData<List<ModelData>>()

    val SONGS: MutableList<ModelData.Song> = mutableListOf()

    val SONGS_LIVE = MutableLiveData<List<ModelData.Song>>()

    fun parseSongs(jsonString: String): List<ModelData.Song> {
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
                Calendar.getInstance(TimeZone.getTimeZone("UTC")).apply { timeInMillis = releasedAt }.get(Calendar.YEAR).toLong()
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

    fun loadSongs(context: Context) {
        if (SONGS.isNotEmpty()) {
            SONGS_LIVE.postValue(SONGS.toList())
            return
        }
        try {
            val jsonString = context.assets.open("miksing-export.json").bufferedReader().use { it.readText() }
            val loadedSongs = parseSongs(jsonString)
            SONGS.clear()
            SONGS.addAll(loadedSongs)
            SONGS_LIVE.postValue(SONGS.toList())
        } catch (e: Exception) {
            Log.e("ModelRepository", "Error loading miksing-export.json", e)
        }
    }

    fun clear() {
        ITEMS.clear()
        ITEMS.addAll(listOf(APERO, BISTRO, CLUB))
    }

    fun add(audio: ModelData.Audio?, video: ModelData.Video) {
        val path = "${video.path}/ps_${video.name}.jpg"
        Firebase.storage.reference.child(path).downloadUrl.addOnSuccessListener { uri ->
            val posterUrl = uri.toString()
            audio?.posterUrl = posterUrl
            video.posterUrl = posterUrl

            if (audio != null) {
                ITEMS.add(audio)
            }
            ITEMS.add(video)
            LIVE.postValue(ITEMS.toList())
        }.addOnFailureListener {
            // Still add items even if poster fails to load
            if (audio != null) {
                ITEMS.add(audio)
            }
            ITEMS.add(video)
            LIVE.postValue(ITEMS.toList())
        }
    }
}
