package com.tregz.tremenz.io.model

import android.content.Context
import android.util.Log
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch
import org.json.JSONObject
import java.util.Calendar
import java.util.Locale
import java.util.TimeZone

private const val TAG = "ModelParser"

/**
 * Whether the channel load is already in flight. Only ever touched from the main thread, where
 * [loadChannels] is called, so a recreated activity does not start a second parse of the asset.
 */
private var isLoadingChannels = false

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

actual fun parseMusicVideosJson(
    jsonString: String
): Map<String, Map<String, List<ModelData.Song>>> {
    val root = JSONObject(jsonString)
    val channels = mutableMapOf<String, Map<String, List<ModelData.Song>>>()
    val channelKeys = root.keys()
    while (channelKeys.hasNext()) {
        val channel = channelKeys.next()
        val bucketObject = root.optJSONObject(channel) ?: continue
        val buckets = mutableMapOf<String, List<ModelData.Song>>()
        val bucketKeys = bucketObject.keys()
        while (bucketKeys.hasNext()) {
            val bucket = bucketKeys.next()
            val array = bucketObject.optJSONArray(bucket) ?: continue
            val songs = mutableListOf<ModelData.Song>()
            for (index in 0 until array.length()) {
                val obj = array.optJSONObject(index) ?: continue
                // An entry we cannot resolve to a video id is unplayable, so it is dropped rather
                // than parked in the queue where it would stall continuous playback.
                val id = youtubeVideoId(obj.optString("youtube_url", "")) ?: continue
                val genre = obj.optString("genre", "")
                val song = ModelData.Song(
                    id = id,
                    artist = obj.optString("artist", ""),
                    name = obj.optString("title", ""),
                    genre = genre.ifBlank { "YouTube" },
                    year = releaseYear(obj.optString("release_date", ""))
                )
                val artwork = obj.optString("artwork", "")
                if (artwork.isNotBlank()) song.posterUrl = artwork
                songs.add(song)
            }
            buckets[bucket] = songs
        }
        channels[channel] = buckets
    }
    return channels
}

/** Reads the bundled `miksing-export.json` asset into the repository, once per process. */
fun ModelRepository.loadSongs(context: Context) {
    if (SONGS.isNotEmpty()) {
        publishSongs()
    } else {
        try {
            val jsonString = context.assets.open("miksing-export.json")
                .bufferedReader()
                .use { it.readText() }
            setSongs(parseSongsJson(jsonString))
        } catch (e: Exception) {
            Log.e(TAG, "Error loading miksing-export.json", e)
        }
    }
    loadChannels(context)
}

/**
 * Reads the bundled `music_videos.json` asset — the Channels programming — once per process. It is
 * the better part of a megabyte, so the read and the parse stay off the main thread; the Channels
 * tab observes [ModelRepository.CHANNELS_LIVE] and lights up once they land.
 */
fun ModelRepository.loadChannels(context: Context) {
    if (CHANNELS_DATA.isNotEmpty() || isLoadingChannels) return
    isLoadingChannels = true
    // The application context, not the activity: the parse outlives a recreated activity.
    val assets = context.applicationContext.assets
    CoroutineScope(Dispatchers.IO).launch {
        try {
            val jsonString = assets.open("music_videos.json")
                .bufferedReader()
                .use { it.readText() }
            setChannels(parseMusicVideosJson(jsonString))
        } catch (e: Exception) {
            Log.e(TAG, "Error loading music_videos.json", e)
        } finally {
            isLoadingChannels = false
        }
    }
}
