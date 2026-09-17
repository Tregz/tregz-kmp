package com.tregz.tremenz.ui.media

import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.layout.ContentScale
import coil3.compose.AsyncImage
import com.tregz.tremenz.R

@Composable
actual fun MediaImage(
    url: String?,
    contentDescription: String?,
    modifier: Modifier,
    contentScale: ContentScale
) {
    AsyncImage(
        model = url ?: R.drawable.ic_launcher_background,
        contentDescription = contentDescription,
        contentScale = contentScale,
        modifier = modifier
    )
}
