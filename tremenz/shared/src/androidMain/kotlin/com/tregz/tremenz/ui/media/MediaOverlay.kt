package com.tregz.tremenz.ui.media

import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.viewinterop.AndroidView
import com.tregz.tremenz.ui.component.LoadingView

@Composable
actual fun MediaOverlay(modifier: Modifier) {
    AndroidView(
        factory = { ctx ->
            LoadingView(ctx).apply {
                on()
            }
        },
        update = { view ->
            view.on()
        },
        modifier = modifier
    )
}
