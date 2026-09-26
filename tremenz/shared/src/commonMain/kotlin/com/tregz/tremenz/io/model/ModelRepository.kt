package com.tregz.tremenz.io.model

import com.tregz.tremenz.io.cloud.CloudPath
import com.tregz.tremenz.ui.icon.IconKey
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow

object ModelRepository {

    val APERO = ModelData.Section(CloudPath.APERO.toString(), IconKey.WINE)
    val BISTRO = ModelData.Section(CloudPath.BISTRO.toString(), IconKey.BEER)
    val CLUB = ModelData.Section(CloudPath.CLUB.toString(), IconKey.COCKTAIL)

    val ITEMS: MutableList<ModelData> = emptyList<ModelData>().toMutableList()

    private val live = MutableStateFlow<List<ModelData>>(emptyList())
    val LIVE: StateFlow<List<ModelData>> = live.asStateFlow()

    val SONGS: MutableList<ModelData.Song> = mutableListOf()

    private val songsLive = MutableStateFlow<List<ModelData.Song>>(emptyList())
    val SONGS_LIVE: StateFlow<List<ModelData.Song>> = songsLive.asStateFlow()

    /** The hourly channel programming, keyed by channel name and then by its a-z hour bucket. */
    val CHANNELS_DATA: MutableMap<String, Map<String, List<ModelData.Song>>> = mutableMapOf()

    private val channelsLive =
        MutableStateFlow<Map<String, Map<String, List<ModelData.Song>>>>(emptyMap())
    val CHANNELS_LIVE: StateFlow<Map<String, Map<String, List<ModelData.Song>>>> =
        channelsLive.asStateFlow()

    /**
     * The queue continuous playback walks. It is the whole [SONGS] catalogue by default and the
     * current hour of one channel while that channel plays, so the hosts can advance through either
     * without knowing which one the user started.
     */
    val ACTIVE_SONGS: MutableList<ModelData.Song> = mutableListOf()

    private val activeChannel = MutableStateFlow<String?>(null)

    /** The channel feeding [ACTIVE_SONGS], or null when the queue is the whole catalogue. */
    val ACTIVE_CHANNEL: StateFlow<String?> = activeChannel.asStateFlow()

    fun parseSongs(jsonString: String): List<ModelData.Song> = parseSongsJson(jsonString)

    fun parseChannels(jsonString: String): Map<String, Map<String, List<ModelData.Song>>> =
        parseMusicVideosJson(jsonString)

    fun parseMixes(jsonString: String): List<Pair<ModelData.Audio?, ModelData.Video>> =
        parseMixesJson(jsonString)

    /** Replaces or populates the mixes catalogue and republishes to observers. */
    fun setMixes(pairs: List<Pair<ModelData.Audio?, ModelData.Video>>) {
        if (ITEMS.isEmpty()) {
            ITEMS.addAll(listOf(APERO, BISTRO, CLUB))
        }
        for (pair in pairs) {
            val audio = pair.first
            val video = pair.second
            if (audio != null) {
                val idx = ITEMS.indexOfFirst { it is ModelData.Audio && it.id == audio.id }
                if (idx >= 0) ITEMS[idx] = audio else ITEMS.add(audio)
            }
            val idx = ITEMS.indexOfFirst { it is ModelData.Video && it.id == video.id }
            if (idx >= 0) ITEMS[idx] = video else ITEMS.add(video)
        }
        live.value = ITEMS.toList()
    }

    /** Replaces the cached songs and republishes them to observers. */
    fun setSongs(songs: List<ModelData.Song>) {
        SONGS.clear()
        SONGS.addAll(songs)
        songsLive.value = SONGS.toList()
        setActiveSongs(SONGS)
    }

    /** Republishes the cached songs without re-reading them. */
    fun publishSongs() {
        songsLive.value = SONGS.toList()
    }

    /** Replaces the cached channel programming and republishes it to observers. */
    fun setChannels(channels: Map<String, Map<String, List<ModelData.Song>>>) {
        CHANNELS_DATA.clear()
        CHANNELS_DATA.putAll(channels)
        channelsLive.value = CHANNELS_DATA.toMap()
    }

    /**
     * Points continuous playback at [songs]. [channel] names the channel they came from so the
     * Channels tab can show which one is on air; null means the queue is the whole catalogue.
     */
    fun setActiveSongs(songs: List<ModelData.Song>, channel: String? = null) {
        // Copied first: the caller is allowed to hand us ACTIVE_SONGS or SONGS itself.
        val next = songs.toList()
        ACTIVE_SONGS.clear()
        ACTIVE_SONGS.addAll(next)
        activeChannel.value = channel
    }

    fun clear() {
        ITEMS.clear()
        ITEMS.addAll(listOf(APERO, BISTRO, CLUB))
    }

    /**
     * Adds or updates a pair in the catalogue. Resolving [posterUrl] needs cloud storage, so
     * the caller — the platform [com.tregz.tremenz.io.cloud.CloudSource] — supplies it, or null
     * when the lookup failed.
     */
    fun add(audio: ModelData.Audio?, video: ModelData.Video, posterUrl: String?) {
        audio?.posterUrl = posterUrl
        video.posterUrl = posterUrl

        if (audio != null) {
            val idx = ITEMS.indexOfFirst { it is ModelData.Audio && it.id == audio.id }
            if (idx >= 0) ITEMS[idx] = audio else ITEMS.add(audio)
        }
        val idx = ITEMS.indexOfFirst { it is ModelData.Video && it.id == video.id }
        if (idx >= 0) ITEMS[idx] = video else ITEMS.add(video)
        live.value = ITEMS.toList()
    }
}
