@file:JvmName("MediaSurfaceAndroid")

package com.tregz.tremenz.ui.media

import android.view.SurfaceView
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.viewinterop.AndroidView
import com.tregz.tremenz.io.player.PlayerMedia

@Composable
actual fun MediaSurface(player: PlayerMedia, modifier: Modifier) {
    AndroidView(
        factory = { ctx ->
            SurfaceView(ctx).apply {
                holder.addCallback(player.video)
            }
        },
        // The player is static, so a callback left behind would pile up per surface.
        onRelease = { it.holder.removeCallback(player.video) },
        modifier = modifier
    )
}
