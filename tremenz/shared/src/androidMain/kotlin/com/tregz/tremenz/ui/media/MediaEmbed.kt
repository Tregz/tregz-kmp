package com.tregz.tremenz.ui.media

import android.util.Log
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
import com.tregz.tremenz.ui.web.setContinuousMix
import kotlinx.coroutines.launch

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
            WebView(ctx).apply {
                initYouTube(
                    videoId,
                    { state -> currentOnStateChange(state) },
                    { error -> currentOnError(error) },
                    { currentOnEnding() },
                    { currentOnAdDetected() }
                )
            }
        },
        update = { webView ->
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
                
                if (isContinuousMix) {
                    kotlinx.coroutines.CoroutineScope(kotlinx.coroutines.Dispatchers.Main).launch {
                        com.tregz.tremenz.ui.media.AudioExtractor.extractAndPlayTransition(videoId)
                    }
                }
                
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
        modifier = modifier
    )
}

@Composable
actual fun MediaEmbedAudio(url: String?, modifier: Modifier) {
    // Mixcloud iframe widget
    AndroidView(
        factory = { ctx ->
            WebView(ctx).apply {
                play(url)
            }
        },
        update = { webView ->
            webView.play(url)
        },
        modifier = modifier
    )
}
