package com.tregz.tremenz.io.model

import kotlin.js.Date
import kotlin.js.Json
import kotlinx.browser.window
import kotlinx.coroutines.MainScope
import kotlinx.coroutines.await
import kotlinx.coroutines.launch

/** Whether the channel fetch is already in flight, so a second call does not start another. */
private var isLoadingChannels = false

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

actual fun parseMusicVideosJson(
    jsonString: String
): Map<String, Map<String, List<ModelData.Song>>> {
    val root = JSON.parse<Json>(jsonString)
    val channels = mutableMapOf<String, Map<String, List<ModelData.Song>>>()
    for (channel in keysOf(root)) {
        val bucketObject = root[channel] as? Json ?: continue
        val buckets = mutableMapOf<String, List<ModelData.Song>>()
        for (bucket in keysOf(bucketObject)) {
            val array = bucketObject[bucket] as? Array<*> ?: continue
            val songs = mutableListOf<ModelData.Song>()
            for (entry in array) {
                val obj = entry as? Json ?: continue
                // An entry we cannot resolve to a video id is unplayable, so it is dropped rather
                // than parked in the queue where it would stall continuous playback.
                val id = youtubeVideoId(obj["youtube_url"] as? String ?: "") ?: continue
                val genre = obj["genre"] as? String
                val song = ModelData.Song(
                    id = id,
                    artist = obj["artist"] as? String ?: "",
                    name = obj["title"] as? String ?: "",
                    genre = if (genre.isNullOrBlank()) "YouTube" else genre,
                    year = releaseYear(obj["release_date"] as? String ?: "")
                )
                val artwork = obj["artwork"] as? String
                if (!artwork.isNullOrBlank()) song.posterUrl = artwork
                songs.add(song)
            }
            buckets[bucket] = songs
        }
        channels[channel] = buckets
    }
    return channels
}

private fun keysOf(json: Json): Array<String> =
    js("Object").keys(json).unsafeCast<Array<String>>()

fun ModelRepository.loadSongs() {
    if (SONGS.isNotEmpty()) {
        publishSongs()
    } else {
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
    loadChannels()
}

/**
 * Fetches `music_videos.json` — the Channels programming — once per page load. The Channels tab
 * observes [ModelRepository.CHANNELS_LIVE] and lights up once it lands.
 */
fun ModelRepository.loadChannels() {
    if (CHANNELS_DATA.isNotEmpty() || isLoadingChannels) return
    isLoadingChannels = true
    MainScope().launch {
        try {
            val response = window.fetch("music_videos.json", js("{}")).await()
            val text = response.text().await()
            setChannels(parseMusicVideosJson(text))
        } catch (e: Throwable) {
            console.error("Error loading music_videos.json: ", e)
        } finally {
            isLoadingChannels = false
        }
    }
}

actual fun parseMixesJson(jsonString: String): List<Pair<ModelData.Audio?, ModelData.Video>> {
    val root = JSON.parse<Json>(jsonString)
    val pairs = mutableListOf<Pair<ModelData.Audio?, ModelData.Video>>()
    for (category in keysOf(root)) {
        val listArray = root[category] as? Array<*> ?: continue
        for (item in listArray) {
            val obj = item as? Json ?: continue
            val id = obj["id"] as? String ?: continue
            val name = obj["name"] as? String ?: ""
            val path = obj["path"] as? String ?: category
            val type = obj["type"] as? String ?: ""
            val year = (obj["year"] as? Number)?.toLong() ?: 0L
            val sono = obj["sono"] as? String
            val host = obj["host"] as? String
            val posterUrl = obj["posterUrl"] as? String

            val audio = if (sono != null && (sono.contains("mixcloud") || sono.contains("soundcloud"))) {
                ModelData.Audio(
                    id = id,
                    name = name,
                    path = path,
                    sono = sono,
                    type = type,
                    year = year
                ).also { it.posterUrl = posterUrl }
            } else null

            val video = ModelData.Video(
                id = id,
                host = host,
                name = name,
                path = path,
                type = type,
                year = year
            ).also { it.posterUrl = posterUrl }

            val tracksArray = obj["list"] as? Array<*>
            if (tracksArray != null) {
                for (tEntry in tracksArray) {
                    val tObj = tEntry as? Json ?: continue
                    val track = ModelData.Track(
                        id = tObj["id"] as? String ?: "",
                        artist = tObj["artist"] as? String ?: "Undefined artist",
                        cut = tObj["cut"] as? String,
                        edition = tObj["edition"] as? String,
                        featuring = tObj["featuring"] as? String,
                        mix = tObj["mix"] as? String,
                        title = tObj["title"] as? String ?: "Undefined title"
                    )
                    audio?.list?.add(track)
                    video.list.add(track)
                }
            }

            pairs.add(Pair(audio, video))
        }
    }
    return pairs
}

private var isLoadingMixes = false

/**
 * Fetches `mixes.json` — the bundled mixes catalogue — for instant display on page load.
 */
fun ModelRepository.loadMixes() {
    if (ITEMS.any { it is ModelData.Media } || isLoadingMixes) return
    isLoadingMixes = true
    MainScope().launch {
        try {
            val response = window.fetch("mixes.json", js("{}")).await()
            val text = response.text().await()
            setMixes(parseMixesJson(text))
        } catch (e: Throwable) {
            console.error("Error loading mixes.json: ", e)
        } finally {
            isLoadingMixes = false
        }
    }
}
