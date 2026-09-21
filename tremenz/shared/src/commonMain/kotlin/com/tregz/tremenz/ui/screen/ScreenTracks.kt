package com.tregz.tremenz.ui.screen

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Switch
import androidx.compose.material3.SwitchDefaults
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.tregz.tremenz.io.model.ModelData
import com.tregz.tremenz.io.model.ModelRepository
import com.tregz.tremenz.ui.component.CardMedia

/** The Tracks destination: the `miksing-export.json` songs, played back to back when mixed. */
@Composable
fun ScreenTracks(
    currentMedia: ModelData.Media?,
    isSongPlaying: Boolean,
    isPreparingSong: Boolean,
    isContinuousMix: Boolean,
    onContinuousMixToggle: (Boolean) -> Unit,
    onPlayMedia: (ModelData.Media) -> Unit,
    onShowDetails: (ModelData.Media) -> Unit,
    modifier: Modifier = Modifier
) {
    val scheme = MaterialTheme.colorScheme
    val songsList by ModelRepository.SONGS_LIVE.collectAsState()

    LazyColumn(modifier = modifier.fillMaxWidth()) {
        // Header: Continuous mix switch
        item {
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(horizontal = 16.dp, vertical = 8.dp),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.SpaceBetween
            ) {
                Text(
                    text = "Continuous mix",
                    color = scheme.onBackground,
                    fontSize = 16.sp,
                    fontWeight = FontWeight.SemiBold
                )
                Switch(
                    checked = isContinuousMix,
                    onCheckedChange = onContinuousMixToggle,
                    colors = SwitchDefaults.colors(
                        checkedThumbColor = scheme.onPrimary,
                        checkedTrackColor = scheme.primary
                    )
                )
            }
        }

        items(songsList) { song ->
            val isCurrentSong = currentMedia == song
            CardMedia(
                media = song,
                isPlaying = isCurrentSong && isSongPlaying,
                isPreparing = isCurrentSong && isPreparingSong,
                onPlayClick = {
                    // Starting here hands continuous playback back to the whole catalogue, in case
                    // a channel from the Channels tab was the queue until now.
                    ModelRepository.setActiveSongs(songsList)
                    onPlayMedia(song)
                },
                onInfoClick = { onShowDetails(song) }
            )
        }
    }
}
