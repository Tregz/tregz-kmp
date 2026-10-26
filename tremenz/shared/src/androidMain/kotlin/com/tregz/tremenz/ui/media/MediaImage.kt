package com.tregz.tremenz.ui.media

import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.res.painterResource
import coil3.compose.AsyncImage
import com.tregz.tremenz.R

@Composable
actual fun MediaImage(
    url: String?,
    contentDescription: String?,
    modifier: Modifier,
    contentScale: ContentScale
) {
    val placeholder = painterResource(R.drawable.ic_launcher_background)
    AsyncImage(
        model = url ?: R.drawable.ic_launcher_background,
        error = placeholder,
        fallback = placeholder,
        contentDescription = contentDescription,
        contentScale = contentScale,
        modifier = modifier
    )
}
