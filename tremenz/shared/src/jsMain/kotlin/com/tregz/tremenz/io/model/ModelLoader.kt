package com.tregz.tremenz.io.model

import kotlinx.browser.window
import kotlinx.coroutines.MainScope
import kotlinx.coroutines.await
import kotlinx.coroutines.launch

/** Whether the channel fetch is already in flight, so a second call does not start another. */
private var isLoadingChannels = false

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
