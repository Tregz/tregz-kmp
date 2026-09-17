package com.tregz.tremenz.ui.media

import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier

/**
 * The cast affordance in the app bar: a `MediaRouteButton` on Android, nothing on targets without
 * a sender SDK. Session and load handling stay with the platform host, which already owns the
 * device connection.
 */
@Composable
expect fun MediaCast(
    isInfoOpen: Boolean,
    onInfoToggle: () -> Unit,
    modifier: Modifier = Modifier
)
