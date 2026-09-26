package com.tregz.tremenz.io.model

/**
 * Decodes the `miksing-export.json` payload into songs. The JSON reader and the epoch-to-year
 * conversion are platform APIs, so the parse itself is an `actual` per target.
 */
expect fun parseSongsJson(jsonString: String): List<ModelData.Song>

/**
 * Decodes the `music_videos.json` payload into the channel programming: channel name, then the a-z
 * hour bucket [ModelChannel.bucketsAt] resolves, then the songs that bucket plays.
 */
expect fun parseMusicVideosJson(jsonString: String): Map<String, Map<String, List<ModelData.Song>>>

/**
 * Decodes the `mixes.json` payload into audio/video pairs for the Playlists catalogue.
 */
expect fun parseMixesJson(jsonString: String): List<Pair<ModelData.Audio?, ModelData.Video>>
