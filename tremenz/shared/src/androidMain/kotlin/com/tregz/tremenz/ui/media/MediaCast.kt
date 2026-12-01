package com.tregz.tremenz.ui.media

import android.util.Log
import android.view.View
import androidx.compose.foundation.layout.size
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import androidx.compose.ui.viewinterop.AndroidView
import androidx.mediarouter.app.MediaRouteButton
import com.google.android.gms.cast.framework.CastButtonFactory

@Composable
actual fun MediaCast(
    isInfoOpen: Boolean,
    onInfoToggle: () -> Unit,
    modifier: Modifier
) {
    AndroidView(
        factory = { ctx ->
            // Without Play Services (or with a stale copy) the Cast framework throws on setup.
            try {
                MediaRouteButton(ctx).apply {
                    CastButtonFactory.setUpMediaRouteButton(ctx, this)
                }
            } catch (e: Exception) {
                Log.w("MediaCast", "Cast button unavailable: ${e.message}")
                View(ctx)
            }
        },
        // The caller's 24 dp suits the web icon; the route button needs the full 48 dp touch target.
        modifier = Modifier.size(48.dp)
    )
}
