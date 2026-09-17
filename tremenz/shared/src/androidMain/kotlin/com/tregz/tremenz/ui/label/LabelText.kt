package com.tregz.tremenz.ui.label

import androidx.compose.runtime.Composable
import androidx.compose.ui.res.stringResource
import com.tregz.tremenz.R

@Composable
actual fun labelText(key: LabelKey): String = when (key) {
    LabelKey.OUTPUT_TITLE -> stringResource(R.string.output_title)
    LabelKey.ROUTE_CONTACT -> stringResource(R.string.route_contact)
    LabelKey.ROUTE_MIXES -> stringResource(R.string.route_mixes)
    LabelKey.ROUTE_NEWS -> stringResource(R.string.route_news)
    LabelKey.ROUTE_PHOTOS -> stringResource(R.string.route_photos)
    LabelKey.ROUTE_PLAYLISTS -> stringResource(R.string.route_playlists)
    LabelKey.ROUTE_RADIO -> stringResource(R.string.route_radio)
    LabelKey.ROUTE_TRACKS -> stringResource(R.string.route_tracks)
    LabelKey.TERMS_MESSAGE -> stringResource(R.string.terms_message)
    LabelKey.TERMS_TITLE -> stringResource(R.string.terms_title)
}
