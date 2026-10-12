package com.tregz.tremenz.io.model

import kotlinx.serialization.json.Json
import kotlinx.serialization.json.JsonArray
import kotlinx.serialization.json.JsonElement
import kotlinx.serialization.json.JsonObject
import kotlinx.serialization.json.decodeFromJsonElement
import kotlinx.serialization.decodeFromString
import kotlinx.serialization.json.jsonObject

private val json = Json {
    ignoreUnknownKeys = true
    isLenient = true
    coerceInputValues = true
}

private const val MILLIS_PER_DAY = 86_400_000L

/**
 * Decodes the `miksing-export.json` payload into songs, sorted by artist. An entry that is not a
 * well-formed object is skipped, as the per-platform parsers this replaces did; a payload that is
 * not JSON at all throws, and the loaders catch it.
 */
fun parseSongsJson(jsonString: String): List<ModelData.Song> {
    val songs = json.parseToJsonElement(jsonString).jsonObject["song"] as? JsonObject
        ?: return emptyList()
    return songs.mapNotNull { (id, element) ->
        element.decodeOrNull<ModelWireSong>()?.toSong(id)
    }.sortedBy { it.artist.lowercase() }
}

/**
 * Decodes the `music_videos.json` payload into the channel programming: channel name, then the a-z
 * hour bucket [ModelChannel.bucketsAt] resolves, then the songs that bucket plays.
 */
fun parseMusicVideosJson(jsonString: String): Map<String, Map<String, List<ModelData.Song>>> {
    val root = json.parseToJsonElement(jsonString).jsonObject
    val channels = mutableMapOf<String, Map<String, List<ModelData.Song>>>()
    for ((channel, bucketElement) in root) {
        val bucketObject = bucketElement as? JsonObject ?: continue
        val buckets = mutableMapOf<String, List<ModelData.Song>>()
        for ((bucket, array) in bucketObject) {
            if (array !is JsonArray) continue
            buckets[bucket] = array.mapNotNull { it.decodeOrNull<ModelWireClip>()?.toSong() }
        }
        channels[channel] = buckets
    }
    return channels
}

/**
 * Decodes the `mixes.json` payload into audio/video pairs for the Playlists catalogue.
 */
fun parseMixesJson(jsonString: String): List<Pair<ModelData.Audio?, ModelData.Video>> {
    val root = json.parseToJsonElement(jsonString).jsonObject
    val pairs = mutableListOf<Pair<ModelData.Audio?, ModelData.Video>>()
    for ((category, array) in root) {
        if (array !is JsonArray) continue
        for (element in array) {
            val mix = element.decodeOrNull<ModelWireMix>() ?: continue
            if (mix.id.isEmpty()) continue
            pairs.add(mix.toPair(category))
        }
    }
    return pairs
}

/**
 * Maps a Firestore mix document, already serialized to JSON, onto the same audio/video pair
 * [parseMixesJson] builds. The document carries no `id` or `path`: they are the document id and the
 * collection it was read from. [trackJsons] are the `list` subcollection documents, each with its id.
 */
fun parseMixDocument(
    id: String,
    path: String,
    mixJson: String,
    trackJsons: List<String>
): Pair<ModelData.Audio?, ModelData.Video> {
    val mix = json.decodeFromString<ModelWireMix>(mixJson)
    val tracks = trackJsons.mapNotNull { runCatching { json.decodeFromString<ModelWireTrack>(it) }.getOrNull() }
    return mix.copy(id = id, path = path, list = tracks).toPair(path)
}

private inline fun <reified T> JsonElement.decodeOrNull(): T? =
    if (this is JsonObject) runCatching { json.decodeFromJsonElement<T>(this) }.getOrNull() else null

private fun ModelWireSong.toSong(id: String): ModelData.Song {
    val released = releasedAt?.toLong()
    return ModelData.Song(
        id = id,
        artist = artist,
        featuring = featuring,
        mixedBy = mixedBy,
        name = name,
        genre = genre ?: (mixedBy?.let { "Mix: $it" } ?: "YouTube"),
        year = if (released != null && released > 0) utcYear(released) else 0L,
        releasedAt = released
    )
}

/** Null when the clip has no resolvable video id: it is unplayable, so it never reaches the queue. */
private fun ModelWireClip.toSong(): ModelData.Song? {
    val id = youtubeVideoId(youtubeUrl) ?: return null
    return ModelData.Song(
        id = id,
        artist = artist,
        name = title,
        genre = genre?.ifBlank { null } ?: "YouTube",
        year = releaseYear(releaseDate)
    ).also { song -> artwork?.takeIf { it.isNotBlank() }?.let { song.posterUrl = it } }
}

private fun ModelWireMix.toPair(category: String): Pair<ModelData.Audio?, ModelData.Video> {
    val mixPath = path ?: category
    val mixYear = year.toLong()
    val audio = sono
        ?.takeIf { it.contains("mixcloud") || it.contains("soundcloud") }
        ?.let { ModelData.Audio(id, name, mixPath, it, type, mixYear).also { a -> a.posterUrl = posterUrl } }
    val video = ModelData.Video(id, host, name, mixPath, type, mixYear).also { it.posterUrl = posterUrl }
    for (wire in list) {
        val track = ModelData.Track(
            id = wire.id,
            artist = wire.artist,
            cut = wire.cut,
            edition = wire.edition,
            featuring = wire.featuring,
            mix = wire.mix,
            title = wire.title
        )
        audio?.list?.add(track)
        video.list.add(track)
    }
    return audio to video
}

/** The calendar year, in UTC, of an epoch-millisecond timestamp (civil-from-days, no platform API). */
internal fun utcYear(epochMillis: Long): Long {
    val z = epochMillis.floorDiv(MILLIS_PER_DAY) + 719_468
    val era = z.floorDiv(146_097L)
    val dayOfEra = z - era * 146_097
    val yearOfEra = (dayOfEra - dayOfEra / 1_460 + dayOfEra / 36_524 - dayOfEra / 146_096) / 365
    val dayOfYear = dayOfEra - (365 * yearOfEra + yearOfEra / 4 - yearOfEra / 100)
    val monthIndex = (5 * dayOfYear + 2) / 153
    val month = if (monthIndex < 10) monthIndex + 3 else monthIndex - 9
    val year = yearOfEra + era * 400
    return if (month <= 2) year + 1 else year
}
