package com.tregz.tremenz.ui.label

/**
 * Platform neutral handle on a localized string. Each target resolves a key through [labelText];
 * common code never touches `R.string`.
 */
enum class LabelKey {
    OUTPUT_TITLE,
    ROUTE_CONTACT,
    ROUTE_MIXES,
    ROUTE_NEWS,
    ROUTE_PHOTOS,
    ROUTE_PLAYLISTS,
    ROUTE_RADIO,
    ROUTE_TRACKS,
    TERMS_MESSAGE,
    TERMS_TITLE
}
