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
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.compose.ui.viewinterop.AndroidView
import com.tregz.tremenz.R
import com.tregz.tremenz.io.model.ModelData
import com.tregz.tremenz.io.notify.NotifyService
import com.tregz.tremenz.io.player.PlayerVideo
import com.tregz.tremenz.ui.web.play
import com.tregz.tremenz.ui.web.playYouTube

@Composable
fun ContainerPlayer(
    mediaItem: ModelData.Media?,
    player: PlayerVideo,
    isPreparingVideo: Boolean,
    isVideoPlaying: Boolean,
    onVideoPlayToggle: (Boolean) -> Unit,
    fsNotification: NotifyService?,
    modifier: Modifier = Modifier
) {
    Box(
        modifier = modifier
            .background(Color.Black)
    ) {
        if (mediaItem is ModelData.Song) {
            AndroidView(
                factory = { ctx ->
                    WebView(ctx).apply {
                        playYouTube(mediaItem.id)
                    }
                },
                update = { webView ->
                    webView.playYouTube(mediaItem.id)
                },
                modifier = Modifier.fillMaxSize()
            )
        } else if (mediaItem is ModelData.Video) {
            AndroidView(
                factory = { ctx ->
                    SurfaceView(ctx).apply {
                        holder.addCallback(player)
                    }
                },
                modifier = Modifier.fillMaxSize()
            )

            if (isPreparingVideo) {
                CircularProgressIndicator(
                    color = Color.Red,
                    modifier = Modifier.align(Alignment.Center)
                )
            }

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
        } else if (mediaItem is ModelData.Audio) {
            // Audio WebView rendering Mixcloud iframe widget
            AndroidView(
                factory = { ctx ->
                    WebView(ctx).apply {
                        play(mediaItem.sono)
                    }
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
