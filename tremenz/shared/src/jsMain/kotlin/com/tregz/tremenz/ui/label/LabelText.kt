package com.tregz.tremenz.ui.label

import androidx.compose.runtime.Composable

@Composable
actual fun labelText(key: LabelKey): String = when (key) {
    LabelKey.CHANNEL_APERO -> "Apero"
    LabelKey.CHANNEL_BISTRO -> "Bistro"
    LabelKey.CHANNEL_CLUB -> "Club"
    LabelKey.CHANNEL_OFF_AIR -> "Nothing scheduled this hour"
    LabelKey.OUTPUT_TITLE -> "Audio outputs"
    LabelKey.ROUTE_CHANNELS -> "Chans"
    LabelKey.ROUTE_CONTACT -> "Contact"
    LabelKey.ROUTE_EDITS -> "Edits"
    LabelKey.ROUTE_MIXES -> "Mixes"
    LabelKey.ROUTE_NEWS -> "News"
    LabelKey.ROUTE_PHOTOS -> "Photos"
    LabelKey.ROUTE_TRACKS -> "Tracks"
    LabelKey.TERMS_MESSAGE -> "You must first acknowledge and agree that these recordings are for" +
        " private use only."
    LabelKey.TERMS_TITLE -> "Terms and Conditions"
}
