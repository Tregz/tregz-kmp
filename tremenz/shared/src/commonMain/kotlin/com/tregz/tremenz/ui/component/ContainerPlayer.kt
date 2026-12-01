package com.tregz.tremenz.ui.component

import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.core.tween
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.aspectRatio
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.tooling.preview.Preview
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.tregz.tremenz.io.model.ModelData
import com.tregz.tremenz.io.notify.NotifyPlayback
import com.tregz.tremenz.io.player.PlayerMedia
import com.tregz.tremenz.ui.icon.IconKey
import com.tregz.tremenz.ui.icon.iconPainter
import com.tregz.tremenz.ui.label.LabelKey
import com.tregz.tremenz.ui.label.labelText
import com.tregz.tremenz.ui.media.MediaEmbedAudio
import com.tregz.tremenz.ui.media.MediaEmbedVideo
import com.tregz.tremenz.ui.media.MediaImage
import com.tregz.tremenz.ui.media.MediaOverlay
import com.tregz.tremenz.ui.media.MediaSurface
import com.tregz.tremenz.ui.theme.TregzTheme
import kotlinx.coroutines.delay

@Composable
fun ContainerPlayer(
    mediaItem: ModelData.Media?,
    player: PlayerMedia,
    isPreparingVideo: Boolean,
    isVideoPlaying: Boolean,
    onVideoPlayToggle: (Boolean) -> Unit,
    isPreparingSong: Boolean = false,
    isSongPlaying: Boolean = false,
    onSongStateChange: (Int) -> Unit = {},
    onSongError: (Int) -> Unit = {},
    onSongEnding: () -> Unit = {},
    onSongAdDetected: () -> Unit = {},
    onStop: () -> Unit = {},
    fsNotification: NotifyPlayback?,
    modifier: Modifier = Modifier
) {
    // The page background, so the carousel's surround follows the day and night theme like the
    // tab listing below it; the media surfaces keep their own black behind a playing video.
    Box(
        modifier = modifier
            .background(MaterialTheme.colorScheme.background)
    ) {
        if (mediaItem is ModelData.Song) {
            MediaEmbedVideo(
                videoId = mediaItem.id,
                isPlaying = isSongPlaying,
                onStateChange = onSongStateChange,
                onError = onSongError,
                onEnding = onSongEnding,
                onAdDetected = onSongAdDetected,
                modifier = Modifier.fillMaxSize()
            )

            // Poster and loading overlay while preparing YouTube playback
            if (isPreparingSong) {
                MediaImage(
                    url = mediaItem.posterUrl,
                    contentDescription = null,
                    modifier = Modifier.fillMaxSize(),
                    contentScale = ContentScale.Crop
                )

                // Translucent scrim to enhance contrast for the spotlight animation
                Box(
                    modifier = Modifier
                        .fillMaxSize()
                        .background(Color.Black.copy(alpha = 0.35f))
                )

                MediaOverlay(modifier = Modifier.align(Alignment.Center))
                PrepareCancel(onStop, Modifier.align(Alignment.BottomEnd))
            }
        } else if (mediaItem is ModelData.Video) {
            var hasPreparedThisVideo by remember(mediaItem.id) { mutableStateOf(false) }
            // Latched in an effect: writing state while composing invalidates the composition it is in.
            LaunchedEffect(mediaItem.id, isVideoPlaying) {
                if (isVideoPlaying) hasPreparedThisVideo = true
            }

            MediaSurface(
                player = player,
                modifier = Modifier.fillMaxSize()
            )

            // Video placeholder artwork poster
            if (isPreparingVideo || !hasPreparedThisVideo) {
                MediaImage(
                    url = mediaItem.posterUrl,
                    contentDescription = null,
                    modifier = Modifier.fillMaxSize(),
                    contentScale = ContentScale.Crop
                )
            }

            if (isPreparingVideo) {
                // Translucent scrim to enhance contrast for the spotlight animation
                Box(
                    modifier = Modifier
                        .fillMaxSize()
                        .background(Color.Black.copy(alpha = 0.35f))
                )

                MediaOverlay(modifier = Modifier.align(Alignment.Center))
                PrepareCancel(onStop, Modifier.align(Alignment.BottomEnd))
            } else {
                VideoControls(
                    mediaKey = mediaItem.id,
                    title = mediaItem.toString(),
                    isVideoPlaying = isVideoPlaying,
                    onPlayToggle = {
                        // The same state the icon shows, so the label and the action never disagree.
                        if (isVideoPlaying) {
                            player.pause()
                            onVideoPlayToggle(false)
                            fsNotification?.onPlayChanged(false)
                        } else {
                            player.start()
                            onVideoPlayToggle(true)
                            fsNotification?.onPlayChanged(true)
                        }
                    }
                )
            }
        } else if (mediaItem is ModelData.Audio) {
            MediaEmbedAudio(
                url = mediaItem.sono,
                modifier = Modifier.fillMaxSize()
            )
        } else {
            CarouselHero(modifier = Modifier.fillMaxSize())
        }
    }
}

/** How long the video controls stay up during playback before fading out. */
private const val CONTROLS_HIDE_DELAY_MS = 3_000L
private const val CONTROLS_FADE_MS = 300

/**
 * The title and play/pause overlay over a playing video. It fades out [CONTROLS_HIDE_DELAY_MS]
 * after the last tap while playing, and a tap anywhere on the video toggles it. While paused it
 * stays up, so the play control is never hidden on a still frame.
 */
@Composable
private fun VideoControls(
    mediaKey: Any,
    title: String,
    isVideoPlaying: Boolean,
    onPlayToggle: () -> Unit
) {
    var visible by remember(mediaKey) { mutableStateOf(true) }
    // Bumped on every tap so the hide countdown restarts even when `visible` does not change.
    var lastTouch by remember(mediaKey) { mutableIntStateOf(0) }

    LaunchedEffect(visible, isVideoPlaying, lastTouch) {
        if (!isVideoPlaying) {
            visible = true
        } else if (visible) {
            delay(CONTROLS_HIDE_DELAY_MS)
            visible = false
        }
    }

    Box(
        modifier = Modifier
            .fillMaxSize()
            // No ripple: the tap only reveals or hides the overlay and must not flash the video.
            .clickable(
                interactionSource = remember { MutableInteractionSource() },
                indication = null
            ) {
                visible = !visible
                lastTouch++
            }
    ) {
        // Leaving composition once faded keeps the hidden button from catching taps.
        AnimatedVisibility(
            visible = visible,
            enter = fadeIn(tween(CONTROLS_FADE_MS)),
            exit = fadeOut(tween(CONTROLS_FADE_MS)),
            modifier = Modifier.fillMaxSize()
        ) {
            Box(
                modifier = Modifier
                    .fillMaxSize()
                    .padding(16.dp)
            ) {
                Text(
                    text = title,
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
                        onPlayToggle()
                        lastTouch++
                    },
                    modifier = Modifier
                        .size(56.dp)
                        .align(Alignment.Center)
                        .background(Color.Black.copy(alpha = 0.5f), RoundedCornerShape(28.dp))
                ) {
                    Icon(
                        painter = iconPainter(
                            if (isVideoPlaying) IconKey.PAUSE else IconKey.PLAY
                        ),
                        contentDescription = labelText(if (isVideoPlaying) LabelKey.PLAYER_PAUSE else LabelKey.PLAYER_PLAY),
                        tint = Color.White,
                        modifier = Modifier.size(36.dp)
                    )
                }
            }
        }
    }
}

/** A prepare can stall with no timeout, and the play control is hidden until it ends: this stops it. */
@Composable
private fun PrepareCancel(onStop: () -> Unit, modifier: Modifier) {
    TextButton(onClick = onStop, modifier = modifier.padding(8.dp)) {
        Text(text = labelText(LabelKey.ACTION_CANCEL), color = Color.White)
    }
}

@Preview
@Composable
private fun ContainerPlayerPreview() {
    TregzTheme {
        ContainerPlayer(
            mediaItem = null,
            player = remember { PlayerMedia() },
            isPreparingVideo = false,
            isVideoPlaying = false,
            onVideoPlayToggle = {},
            fsNotification = null,
            modifier = Modifier
                .fillMaxWidth()
                .aspectRatio(16f / 9f)
        )
    }
}
