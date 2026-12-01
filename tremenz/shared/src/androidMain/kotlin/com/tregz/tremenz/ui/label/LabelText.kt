package com.tregz.tremenz.ui.label

import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.ui.platform.LocalConfiguration
import androidx.compose.ui.platform.LocalInspectionMode
import androidx.compose.ui.res.stringResource
import com.tregz.polyglot.PolyglotManager
import com.tregz.tremenz.R

private val polyglot by lazy {
    PolyglotManager(
        collectionPath = "strings",
        documentPrefix = "tremenz-",
        version = LabelKey.VERSION,
        defaultStrings = LabelKey.defaults
    )
}

@Composable
actual fun labelText(key: LabelKey): String {
    if (LocalInspectionMode.current) return localLabelText(key)
    val language = LocalConfiguration.current.locales[0]?.language.orEmpty()
    LaunchedEffect(language) {
        polyglot.loadTranslations(language)
    }
    val strings by polyglot.strings.collectAsState()
    return if (strings !== LabelKey.defaults) {
        strings[key.name] ?: localLabelText(key)
    } else {
        localLabelText(key)
    }
}

@Composable
private fun localLabelText(key: LabelKey): String = when (key) {
    LabelKey.ACTION_BACK -> stringResource(R.string.action_back)
    LabelKey.ACTION_CANCEL -> stringResource(R.string.action_cancel)
    LabelKey.ACTION_CLEAR -> stringResource(R.string.action_clear)
    LabelKey.ACTION_RETRY -> stringResource(R.string.action_retry)
    LabelKey.AUDIO_ONLY_OFF -> stringResource(R.string.audio_only_off)
    LabelKey.AUDIO_ONLY_ON -> stringResource(R.string.audio_only_on)
    LabelKey.CHANNEL_APERO -> stringResource(R.string.menu_apero)
    LabelKey.CHANNEL_BISTRO -> stringResource(R.string.menu_bistro)
    LabelKey.CHANNEL_CLUB -> stringResource(R.string.menu_club)
    LabelKey.CHANNEL_OFF_AIR -> stringResource(R.string.channel_off_air)
    LabelKey.CHANNEL_OTHER -> stringResource(R.string.channel_other)
    LabelKey.HERO_PHOTO -> stringResource(R.string.hero_photo)
    LabelKey.INFO_HIDE -> stringResource(R.string.info_hide)
    LabelKey.INFO_SHOW -> stringResource(R.string.info_show)
    LabelKey.MEDIA_COLLAPSE -> stringResource(R.string.media_collapse)
    LabelKey.MEDIA_DETAILS -> stringResource(R.string.media_details)
    LabelKey.MEDIA_EXPAND -> stringResource(R.string.media_expand)
    LabelKey.MEDIA_SEARCH -> stringResource(R.string.media_search)
    LabelKey.MEDIA_SORT_ALPHA -> stringResource(R.string.media_sort_alpha)
    LabelKey.MEDIA_SORT_YEAR -> stringResource(R.string.media_sort_year)
    LabelKey.OUTPUT_TITLE -> stringResource(R.string.output_title)
    LabelKey.PHOTO_LOGO -> stringResource(R.string.photo_logo)
    LabelKey.PLAYER_PAUSE -> stringResource(R.string.player_pause)
    LabelKey.PLAYER_PLAY -> stringResource(R.string.player_play)
    LabelKey.PLAYER_UNAVAILABLE -> stringResource(R.string.player_unavailable)
    LabelKey.PRIVACY_POLICY -> stringResource(R.string.privacy_policy)
    LabelKey.ROUTE_CHANNELS -> stringResource(R.string.route_channels)
    LabelKey.ROUTE_CONTACT -> stringResource(R.string.route_contact)
    LabelKey.ROUTE_EDITS -> stringResource(R.string.route_edits)
    LabelKey.ROUTE_MIXES -> stringResource(R.string.route_mixes)
    LabelKey.ROUTE_NEWS -> stringResource(R.string.route_news)
    LabelKey.ROUTE_PHOTOS -> stringResource(R.string.route_photos)
    LabelKey.ROUTE_TRACKS -> stringResource(R.string.route_tracks)
    LabelKey.SETTINGS_LEGAL -> stringResource(R.string.settings_legal)
    LabelKey.SETTINGS_TITLE -> stringResource(R.string.settings_title)
    LabelKey.SHARE_WEBSITE -> stringResource(R.string.share_website)
    LabelKey.STATUS_EMPTY -> stringResource(R.string.status_empty)
    LabelKey.STATUS_FAILED -> stringResource(R.string.status_failed)
    LabelKey.TERMS_MESSAGE -> stringResource(R.string.terms_message)
    LabelKey.TERMS_TITLE -> stringResource(R.string.terms_title)
    else -> LabelKey.defaults[key.name] ?: key.name
}
