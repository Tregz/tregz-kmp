package com.tregz.tremenz.ui.label

import androidx.compose.runtime.Composable
import androidx.compose.ui.res.stringResource
import com.tregz.tremenz.R

@Composable
actual fun labelText(key: LabelKey): String = when (key) {
    LabelKey.CHANNEL_APERO -> stringResource(R.string.menu_apero)
    LabelKey.CHANNEL_BISTRO -> stringResource(R.string.menu_bistro)
    LabelKey.CHANNEL_CLUB -> stringResource(R.string.menu_club)
    LabelKey.CHANNEL_OFF_AIR -> stringResource(R.string.channel_off_air)
    LabelKey.HERO_PHOTO -> stringResource(R.string.hero_photo)
    LabelKey.INFO_HIDE -> stringResource(R.string.info_hide)
    LabelKey.INFO_SHOW -> stringResource(R.string.info_show)
    LabelKey.OUTPUT_TITLE -> stringResource(R.string.output_title)
    LabelKey.ROUTE_CHANNELS -> stringResource(R.string.route_channels)
    LabelKey.ROUTE_CONTACT -> stringResource(R.string.route_contact)
    LabelKey.ROUTE_EDITS -> stringResource(R.string.route_edits)
    LabelKey.ROUTE_MIXES -> stringResource(R.string.route_mixes)
    LabelKey.ROUTE_NEWS -> stringResource(R.string.route_news)
    LabelKey.ROUTE_PHOTOS -> stringResource(R.string.route_photos)
    LabelKey.ROUTE_TRACKS -> stringResource(R.string.route_tracks)
    LabelKey.TERMS_MESSAGE -> stringResource(R.string.terms_message)
    LabelKey.TERMS_TITLE -> stringResource(R.string.terms_title)
    else -> LabelKey.defaults[key.name] ?: key.name
}
