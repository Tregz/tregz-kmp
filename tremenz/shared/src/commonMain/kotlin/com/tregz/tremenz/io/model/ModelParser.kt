package com.tregz.tremenz.io.model

/**
 * Decodes the `miksing-export.json` payload into songs. The JSON reader and the epoch-to-year
 * conversion are platform APIs, so the parse itself is an `actual` per target.
 */
expect fun parseSongsJson(jsonString: String): List<ModelData.Song>
