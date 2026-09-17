package com.tregz.tremenz.ui.media

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.Rect
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.layout.boundsInWindow
import androidx.compose.ui.layout.onGloballyPositioned
import com.tregz.tremenz.io.player.PlayerMedia
import kotlinx.browser.document

@Composable
actual fun MediaSurface(player: PlayerMedia, modifier: Modifier) {
    var bounds by remember { mutableStateOf<Rect?>(null) }

    DisposableEffect(player) {
        val element = player.element
        if (element.parentElement == null) {
            document.body?.appendChild(element)
        }
        onDispose {
            element.remove()
        }
    }

    LaunchedEffect(bounds) {
        val b = bounds ?: return@LaunchedEffect
        val dpr = kotlinx.browser.window.devicePixelRatio.takeIf { it > 0 } ?: 1.0
        val element = player.element
        element.style.left = "${(b.left / dpr).toInt()}px"
        element.style.top = "${(b.top / dpr).toInt()}px"
        element.style.width = "${(b.width / dpr).toInt()}px"
        element.style.height = "${(b.height / dpr).toInt()}px"
    }

    Box(
        modifier = modifier
            .background(Color.Black)
            .onGloballyPositioned { coordinates ->
                bounds = coordinates.boundsInWindow()
            }
    )
}
