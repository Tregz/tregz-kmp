package com.tregz.tremenz.ui.media

import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import com.tregz.tremenz.ui.icon.IconKey
import com.tregz.tremenz.ui.icon.iconPainter

@Composable
actual fun MediaCast(
    isInfoOpen: Boolean,
    onInfoToggle: () -> Unit,
    modifier: Modifier
) {
    IconButton(onClick = onInfoToggle) {
        Icon(
            painter = iconPainter(if (isInfoOpen) IconKey.TV else IconKey.INFO),
            contentDescription = "Info",
            tint = MaterialTheme.colorScheme.onSurface,
            modifier = modifier
        )
    }
}
