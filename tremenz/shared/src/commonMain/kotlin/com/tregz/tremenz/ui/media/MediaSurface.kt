package com.tregz.tremenz.ui.media

import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import com.tregz.tremenz.io.player.PlayerMedia

/** Renders the video output of [player] — a `SurfaceView` on Android, a `<video>` element on web. */
@Composable
expect fun MediaSurface(player: PlayerMedia, modifier: Modifier = Modifier)
