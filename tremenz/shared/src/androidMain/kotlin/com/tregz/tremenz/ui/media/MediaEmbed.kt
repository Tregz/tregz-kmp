package com.tregz.tremenz.ui.media

import android.content.Context
import android.util.Log
import android.view.View
import android.webkit.WebView
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberUpdatedState
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.viewinterop.AndroidView
import com.tregz.tremenz.ui.web.initYouTube
import com.tregz.tremenz.ui.web.loadYouTubeVideo
import com.tregz.tremenz.ui.web.pauseYouTubeVideo
import com.tregz.tremenz.ui.web.play
import com.tregz.tremenz.ui.web.playYouTubeVideo
import com.tregz.tremenz.ui.web.release
import com.tregz.tremenz.ui.web.setContinuousMix

/**
 * A device without a usable WebView provider (disabled, updating, missing) throws on creation.
 * An empty view keeps the screen alive; the player simply never reports, which the host handles.
 */
private fun createWebView(ctx: Context, setup: WebView.() -> Unit): View = try {
    WebView(ctx).apply(setup)
} catch (e: Exception) {
    Log.e("TremenzPlayer", "WebView unavailable: ${e.message}")
    View(ctx)
}

@Composable
actual fun MediaEmbedVideo(
    videoId: String,
    isPlaying: Boolean,
    onStateChange: (Int) -> Unit,
    onError: (Int) -> Unit,
    onEnding: () -> Unit,
    onAdDetected: () -> Unit,
    isContinuousMix: Boolean,
    modifier: Modifier
) {
    var currentVideoId by remember { mutableStateOf(videoId) }
    var lastPlayingState by remember { mutableStateOf<Boolean?>(null) }
    var lastContinuousMixState by remember { mutableStateOf<Boolean?>(null) }
    // The WebView is built once, so the callbacks it captures must stay current across recomposition
    val currentOnStateChange by rememberUpdatedState(onStateChange)
    val currentOnError by rememberUpdatedState(onError)
    val currentOnEnding by rememberUpdatedState(onEnding)
    val currentOnAdDetected by rememberUpdatedState(onAdDetected)

    AndroidView(
        factory = { ctx ->
            createWebView(ctx) {
                initYouTube(
                    videoId,
                    { state -> currentOnStateChange(state) },
                    { error -> currentOnError(error) },
                    { currentOnEnding() },
                    { currentOnAdDetected() }
                )
            }
        },
        update = { view ->
            val webView = view as? WebView ?: return@AndroidView
            Log.d(
                "TremenzPlayer",
                "MediaEmbedVideo update: id=$videoId, isPlaying=$isPlaying, currentVideoId=$currentVideoId"
            )
            if (lastContinuousMixState != isContinuousMix) {
                lastContinuousMixState = isContinuousMix
                webView.setContinuousMix(isContinuousMix)
            }
            if (currentVideoId != videoId) {
                currentVideoId = videoId
                lastPlayingState = isPlaying
                
                webView.loadYouTubeVideo(videoId)
            } else if (lastPlayingState != isPlaying) {
                lastPlayingState = isPlaying
                if (isPlaying) {
                    webView.playYouTubeVideo()
                } else {
                    webView.pauseYouTubeVideo()
                }
            }
        },
        onRelease = { (it as? WebView)?.release() },
        modifier = modifier
    )
}

@Composable
actual fun MediaEmbedAudio(url: String?, modifier: Modifier) {
    // Mixcloud iframe widget; reloading it on every recomposition would restart the track
    var loadedUrl by remember { mutableStateOf<String?>(null) }
    AndroidView(
        factory = { ctx ->
            createWebView(ctx) {
                play(url)
                loadedUrl = url
            }
        },
        update = { view ->
            if (loadedUrl != url) {
                loadedUrl = url
                (view as? WebView)?.play(url)
            }
        },
        onRelease = { (it as? WebView)?.release() },
        modifier = modifier
    )
}
