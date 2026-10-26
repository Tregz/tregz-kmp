package com.tregz.tremenz.io.model

import android.content.Context
import android.util.Log
import kotlinx.coroutines.CancellationException
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.launch

private const val TAG = "ModelLoader"

/**
 * Whether a load is already in flight. Touched from the main thread and from the IO thread that
 * clears it, so it is a flow with a compare-and-set rather than a plain var; a recreated activity
 * then does not start a second parse of the asset.
 */
private val isLoadingChannels = MutableStateFlow(false)
private val isLoadingMixes = MutableStateFlow(false)

/** Logs what a parser dropped, and fails the load when it dropped everything it was given. */
private fun skipped(asset: String): ModelSkipped = { skipped, total ->
    if (skipped > 0) Log.w(TAG, "$asset: dropped $skipped of $total entries")
    check(total == 0 || skipped < total) { "$asset: every entry was dropped" }
}

/** Reads the bundled `miksing-export.json` asset into the repository, once per process. */
fun ModelRepository.loadSongs(context: Context) {
    val app = context.applicationContext
    registerRetry("songs") { loadSongs(app) }
    if (SONGS.isNotEmpty()) {
        publishSongs()
    } else {
        reportSongs(ModelStatus.LOADING)
        try {
            val jsonString = app.assets.open("miksing-export.json")
                .bufferedReader()
                .use { it.readText() }
            setSongs(parseSongsJson(jsonString, skipped("miksing-export.json")))
        } catch (e: Exception) {
            Log.e(TAG, "Error loading miksing-export.json", e)
            reportSongs(ModelStatus.FAILED)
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
    // The application context, not the activity: the parse outlives a recreated activity.
    val assets = context.applicationContext.assets
    registerRetry("channels") { loadChannels(context.applicationContext) }
    if (CHANNELS_DATA.isNotEmpty() || !isLoadingChannels.compareAndSet(false, true)) return
    reportChannels(ModelStatus.LOADING)
    CoroutineScope(Dispatchers.IO).launch {
        try {
            val jsonString = assets.open("music_videos.json")
                .bufferedReader()
                .use { it.readText() }
            setChannels(parseMusicVideosJson(jsonString, skipped("music_videos.json")))
        } catch (e: CancellationException) {
            throw e
        } catch (e: Throwable) {
            Log.e(TAG, "Error loading music_videos.json", e)
            reportChannels(ModelStatus.FAILED)
        } finally {
            isLoadingChannels.value = false
        }
    }
}

/** Reads the bundled `mixes.json` asset into the repository. */
fun ModelRepository.loadMixes(context: Context) {
    val assets = context.applicationContext.assets
    registerRetry("mixes") { loadMixes(context.applicationContext) }
    if (ITEMS.any { it is ModelData.Media } || !isLoadingMixes.compareAndSet(false, true)) return
    reportMixes(ModelStatus.LOADING)
    CoroutineScope(Dispatchers.IO).launch {
        try {
            val jsonString = assets.open("mixes.json")
                .bufferedReader()
                .use { it.readText() }
            setMixes(parseMixesJson(jsonString, skipped("mixes.json")))
        } catch (e: CancellationException) {
            throw e
        } catch (e: Throwable) {
            Log.e(TAG, "Error loading mixes.json", e)
            reportMixes(ModelStatus.FAILED)
        } finally {
            isLoadingMixes.value = false
        }
    }
}
