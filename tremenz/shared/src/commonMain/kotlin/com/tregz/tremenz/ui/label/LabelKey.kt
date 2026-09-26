package com.tregz.tremenz.ui.label

/**
 * Platform neutral handle on a localized string. Each target resolves a key through [labelText];
 * common code never touches `R.string`.
 */
enum class LabelKey {
    CHANNEL_APERO,
    CHANNEL_BISTRO,
    CHANNEL_CLUB,
    CHANNEL_OFF_AIR,
    OUTPUT_TITLE,
    ROUTE_CHANNELS,
    ROUTE_CONTACT,
    ROUTE_EDITS,
    ROUTE_MIXES,
    ROUTE_NEWS,
    ROUTE_PHOTOS,
    ROUTE_TRACKS,
    TERMS_MESSAGE,
    TERMS_TITLE;

    companion object {
        const val VERSION = 1

        val defaults: Map<String, String> = mapOf(
            CHANNEL_APERO.name to "Apero",
            CHANNEL_BISTRO.name to "Bistro",
            CHANNEL_CLUB.name to "Club",
            CHANNEL_OFF_AIR.name to "Nothing scheduled this hour",
            OUTPUT_TITLE.name to "Audio outputs",
            ROUTE_CHANNELS.name to "Chans",
            ROUTE_CONTACT.name to "Contact",
            ROUTE_EDITS.name to "Edits",
            ROUTE_MIXES.name to "Mixes",
            ROUTE_NEWS.name to "News",
            ROUTE_PHOTOS.name to "Photos",
            ROUTE_TRACKS.name to "Tracks",
            TERMS_MESSAGE.name to "You must first acknowledge and agree that these recordings are for private use only.",
            TERMS_TITLE.name to "Terms and Conditions"
        )
    }
}

