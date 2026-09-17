package com.tregz.tremenz.ui.page

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.aspectRatio
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.MaterialTheme
import androidx.compose.runtime.Composable
import androidx.compose.runtime.remember
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.unit.dp
import com.tregz.tremenz.ui.media.MediaImage

/** Number of thumbnails per row. Fixed for now; Phase 5 can widen it once the viewport is observed. */
private const val COLUMNS = 2

/**
 * Web exclusive gallery.
 *
 * Phase 5 points [urls] at `jsMain/resources/assets/photo/`, which the Firebase Hosting bundle
 * already deploys, and replaces the placeholder `MediaImage` JS actual that would otherwise render
 * them blank.
 */
@Composable
fun PagePhotos(
    urls: List<String> = emptyList(),
    modifier: Modifier = Modifier
) {
    val scheme = MaterialTheme.colorScheme
    val rows = remember(urls) { urls.chunked(COLUMNS) }

    Column(
        modifier = modifier
            .fillMaxSize()
            .verticalScroll(rememberScrollState())
    ) {
        PageHeading(
            title = "Photos",
            subtitle = "Behind the decks, on the road and in the room."
        )

        if (rows.isEmpty()) {
            PageEmptyState(message = "The gallery is being put together. Check back soon.")
        } else {
            rows.forEach { row ->
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(horizontal = 12.dp, vertical = 6.dp),
                    horizontalArrangement = Arrangement.spacedBy(12.dp)
                ) {
                    row.forEach { url ->
                        MediaImage(
                            url = url,
                            contentDescription = "Gallery photo",
                            modifier = Modifier
                                .weight(1f)
                                .aspectRatio(1f)
                                .clip(RoundedCornerShape(8.dp))
                                .background(scheme.surfaceVariant),
                            contentScale = ContentScale.Crop
                        )
                    }
                    // Keep the last row aligned with the grid when it is short of a full row.
                    repeat(COLUMNS - row.size) {
                        Row(modifier = Modifier.weight(1f)) {}
                    }
                }
            }
        }
    }
}
