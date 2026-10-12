package com.tregz.tremenz.io.model

import android.content.Context
import android.util.Log
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch

private const val TAG = "ModelLoader"

/**
 * Whether the channel load is already in flight. Only ever touched from the main thread, where
 * [loadChannels] is called, so a recreated activity does not start a second parse of the asset.
 */
private var isLoadingChannels = false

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

private var isLoadingMixes = false

/** Reads the bundled `mixes.json` asset into the repository. */
fun ModelRepository.loadMixes(context: Context) {
    if (ITEMS.any { it is ModelData.Media } || isLoadingMixes) return
    isLoadingMixes = true
    val assets = context.applicationContext.assets
    CoroutineScope(Dispatchers.IO).launch {
        try {
            val jsonString = assets.open("mixes.json")
                .bufferedReader()
                .use { it.readText() }
            setMixes(parseMixesJson(jsonString))
        } catch (e: Exception) {
            Log.e(TAG, "Error loading mixes.json", e)
        } finally {
            isLoadingMixes = false
        }
    }
}
