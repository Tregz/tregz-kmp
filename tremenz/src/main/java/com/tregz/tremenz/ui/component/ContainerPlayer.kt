package com.tregz.tremenz.ui.component

import android.view.SurfaceView
import android.webkit.WebView
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.compose.ui.viewinterop.AndroidView
import coil3.compose.AsyncImage
import com.tregz.tremenz.R
import com.tregz.tremenz.io.model.ModelData
import com.tregz.tremenz.io.notify.NotifyService
import com.tregz.tremenz.io.player.PlayerVideo
import com.tregz.tremenz.ui.web.initYouTube
import com.tregz.tremenz.ui.web.loadYouTubeVideo
import com.tregz.tremenz.ui.web.pauseYouTubeVideo
import com.tregz.tremenz.ui.web.play
import com.tregz.tremenz.ui.web.playYouTubeVideo

@Composable
fun ContainerPlayer(
    mediaItem: ModelData.Media?,
    player: PlayerVideo,
    isPreparingVideo: Boolean,
    isVideoPlaying: Boolean,
    onVideoPlayToggle: (Boolean) -> Unit,
    isPreparingSong: Boolean = false,
    isSongPlaying: Boolean = false,
    onSongPlayToggle: (Boolean) -> Unit = {},
    onSongStateChange: (Int) -> Unit = {},
    onSongError: (Int) -> Unit = {},
    onSongEnding: () -> Unit = {},
    onSongAdDetected: () -> Unit = {},
    fsNotification: NotifyService?,
    modifier: Modifier = Modifier
) {
    Box(
        modifier = modifier
            .background(Color.Black)
    ) {
        if (mediaItem is ModelData.Song) {
            var currentSongId by remember { mutableStateOf(mediaItem.id) }
            var lastPlayingState by remember { mutableStateOf<Boolean?>(null) }
            val currentOnStateChange by androidx.compose.runtime.rememberUpdatedState(onSongStateChange)
            val currentOnError by androidx.compose.runtime.rememberUpdatedState(onSongError)
            val currentOnEnding by androidx.compose.runtime.rememberUpdatedState(onSongEnding)
            val currentOnAdDetected by androidx.compose.runtime.rememberUpdatedState(onSongAdDetected)

            AndroidView(
                factory = { ctx ->
                    WebView(ctx).apply {
                        initYouTube(
                            mediaItem.id,
                            { state -> currentOnStateChange(state) },
                            { error -> currentOnError(error) },
                            { currentOnEnding() },
                            { currentOnAdDetected() }
                        )
                    }
                },
                update = { webView ->
                    android.util.Log.d(
                        "TremenzPlayer",
                        "ContainerPlayer Song update: id=${mediaItem.id}, isSongPlaying=$isSongPlaying, isPreparingSong=$isPreparingSong, currentSongId=$currentSongId"
                    )
                    if (currentSongId != mediaItem.id) {
                        currentSongId = mediaItem.id
                        lastPlayingState = isSongPlaying
                        webView.loadYouTubeVideo(mediaItem.id)
                    } else if (lastPlayingState != isSongPlaying) {
                        lastPlayingState = isSongPlaying
                        if (isSongPlaying) {
                            webView.playYouTubeVideo()
                        } else {
                            webView.pauseYouTubeVideo()
                        }
                    }
                },
                modifier = Modifier.fillMaxSize()
            )

            // Poster and LoadingView overlay while preparing YouTube playback
            if (isPreparingSong) {
                AsyncImage(
                    model = mediaItem.posterUrl ?: R.drawable.ic_launcher_background,
                    contentDescription = "Song Poster Artwork",
                    contentScale = ContentScale.Crop,
                    modifier = Modifier.fillMaxSize()
                )

                // Translucent scrim to enhance contrast for the spotlight animation
                Box(
                    modifier = Modifier
                        .fillMaxSize()
                        .background(Color.Black.copy(alpha = 0.35f))
                )

                AndroidView(
                    factory = { ctx ->
                        LoadingView(ctx).apply {
                            on()
                        }
                    },
                    update = { view ->
                        view.on()
                    },
                    modifier = Modifier.align(Alignment.Center)
                )
            }
        } else if (mediaItem is ModelData.Video) {
            var hasPreparedThisVideo by remember(mediaItem.id) { mutableStateOf(false) }
            if (isVideoPlaying) {
                hasPreparedThisVideo = true
            }

            AndroidView(
                factory = { ctx ->
                    SurfaceView(ctx).apply {
                        holder.addCallback(player)
                    }
                },
                modifier = Modifier.fillMaxSize()
            )

            // Video placeholder artwork poster
            if (isPreparingVideo || !hasPreparedThisVideo) {
                AsyncImage(
                    model = mediaItem.posterUrl ?: R.drawable.ic_launcher_background,
                    contentDescription = "Video Poster Artwork",
                    contentScale = ContentScale.Crop,
                    modifier = Modifier.fillMaxSize()
                )
            }

            if (isPreparingVideo) {
                // Translucent scrim to enhance contrast for the spotlight animation
                Box(
                    modifier = Modifier
                        .fillMaxSize()
                        .background(Color.Black.copy(alpha = 0.35f))
                )

                AndroidView(
                    factory = { ctx ->
                        LoadingView(ctx).apply {
                            on()
                        }
                    },
                    update = { view ->
                        view.on()
                    },
                    modifier = Modifier.align(Alignment.Center)
                )
            } else {
                // Custom video controls overlay
                Box(
                    modifier = Modifier
                        .fillMaxSize()
                        .padding(16.dp)
                ) {
                    Text(
                        text = mediaItem.toString(),
                        color = Color.White,
                        fontSize = 18.sp,
                        fontWeight = FontWeight.Bold,
                        modifier = Modifier
                            .align(Alignment.TopStart)
                            .background(Color.Black.copy(alpha = 0.6f))
                            .padding(4.dp)
                    )

                    IconButton(
                        onClick = {
                            if (player.isPlaying) {
                                player.pause()
                                onVideoPlayToggle(false)
                                fsNotification?.onPlayChanged(false)
                            } else {
                                player.start()
                                onVideoPlayToggle(true)
                                fsNotification?.onPlayChanged(true)
                            }
                        },
                        modifier = Modifier
                            .size(56.dp)
                            .align(Alignment.Center)
                            .background(Color.Black.copy(alpha = 0.5f), RoundedCornerShape(28.dp))
                    ) {
                        Icon(
                            painter = painterResource(
                                if (isVideoPlaying) R.drawable.ic_pause
                                else R.drawable.ic_play
                            ),
                            contentDescription = "Play/Pause",
                            tint = Color.White,
                            modifier = Modifier.size(36.dp)
                        )
                    }
                }
            }
        } else if (mediaItem is ModelData.Audio) {
            // Audio WebView rendering Mixcloud iframe widget
            AndroidView(
                factory = { ctx ->
                    WebView(ctx).apply {
                        play(mediaItem.sono)
                    }
                },
                update = { webView ->
                    webView.play(mediaItem.sono)
                },
                modifier = Modifier.fillMaxSize()
            )
        } else {
            // Idle display
            Box(modifier = Modifier.fillMaxSize()) {
                Box(
                    modifier = Modifier
                        .fillMaxSize()
                        .background(Color.Black.copy(alpha = 0.5f))
                )
                Text(
                    text = "Awaiting Playback...",
                    color = Color.White,
                    fontSize = 20.sp,
                    fontWeight = FontWeight.Bold,
                    modifier = Modifier.align(Alignment.Center)
                )
            }
        }
    }
}
