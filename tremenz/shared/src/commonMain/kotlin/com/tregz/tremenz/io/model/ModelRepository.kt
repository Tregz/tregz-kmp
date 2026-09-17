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

    fun parseSongs(jsonString: String): List<ModelData.Song> = parseSongsJson(jsonString)

    /** Replaces the cached songs and republishes them to observers. */
    fun setSongs(songs: List<ModelData.Song>) {
        SONGS.clear()
        SONGS.addAll(songs)
        songsLive.value = SONGS.toList()
    }

    /** Republishes the cached songs without re-reading them. */
    fun publishSongs() {
        songsLive.value = SONGS.toList()
    }

    fun clear() {
        ITEMS.clear()
        ITEMS.addAll(listOf(APERO, BISTRO, CLUB))
    }

    /**
     * Adds a freshly fetched pair to the catalogue. Resolving [posterUrl] needs cloud storage, so
     * the caller — the platform [com.tregz.tremenz.io.cloud.CloudSource] — supplies it, or null
     * when the lookup failed.
     */
    fun add(audio: ModelData.Audio?, video: ModelData.Video, posterUrl: String?) {
        audio?.posterUrl = posterUrl
        video.posterUrl = posterUrl

        if (audio != null) {
            ITEMS.add(audio)
        }
        ITEMS.add(video)
        live.value = ITEMS.toList()
    }
}
