package com.tregz.tremenz.ui.screen

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.wrapContentWidth
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.grid.GridCells
import androidx.compose.foundation.lazy.grid.GridItemSpan
import androidx.compose.foundation.lazy.grid.LazyVerticalGrid
import androidx.compose.foundation.lazy.grid.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.foundation.selection.toggleable
import androidx.compose.ui.semantics.Role
import androidx.compose.material3.Switch
import androidx.compose.material3.SwitchDefaults
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import com.tregz.tremenz.io.model.ModelChannel
import com.tregz.tremenz.io.model.ModelData
import com.tregz.tremenz.io.model.ModelRepository
import com.tregz.tremenz.io.model.currentLocalHour
import com.tregz.tremenz.ui.icon.IconKey
import com.tregz.tremenz.ui.icon.iconPainter
import com.tregz.tremenz.ui.label.LabelKey
import com.tregz.tremenz.ui.label.labelText

/**
 * The Channels destination: Apero, Bistro and Club, each playing whatever `music_videos.json` has
 * scheduled for the current local hour, back to back. Starting one points the shared playback queue
 * at that hour's songs, so the host's auto-advance walks the channel instead of the whole catalogue.
 */
@Composable
fun ScreenChannels(
    currentMedia: ModelData.Media?,
    isSongPlaying: Boolean,
    isPreparingSong: Boolean,
    onPlayMedia: (ModelData.Media) -> Unit,
    modifier: Modifier = Modifier
) {
    // Observed rather than read once: on Android the programming is parsed off the main thread, so
    // the tab can be on screen before it arrives.
    val channels by ModelRepository.CHANNELS_LIVE.collectAsState()
    val activeChannel by ModelRepository.ACTIVE_CHANNEL.collectAsState()

    var startFromBeginning by remember { mutableStateOf(false) }

    // Cards stay one per row until the pane can hold two of them side by side.
    LazyVerticalGrid(
        columns = GridCells.Adaptive(minSize = 400.dp),
        modifier = modifier
            .fillMaxWidth()
            .wrapContentWidth(Alignment.CenterHorizontally)
            .widthIn(max = 1200.dp)
    ) {
        item(span = { GridItemSpan(maxLineSpan) }) {
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .toggleable(
                        value = startFromBeginning,
                        role = Role.Switch,
                        onValueChange = { startFromBeginning = it }
                    )
                    .padding(horizontal = 16.dp, vertical = 8.dp),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.SpaceBetween
            ) {
                Text(
                    text = labelText(LabelKey.CONTROL_START_FROM_BEGINNING),
                    color = MaterialTheme.colorScheme.onBackground,
                    style = MaterialTheme.typography.titleMedium,
                    fontWeight = FontWeight.SemiBold
                )
                Switch(
                    checked = startFromBeginning,
                    onCheckedChange = null,
                    colors = SwitchDefaults.colors(
                        checkedThumbColor = MaterialTheme.colorScheme.onPrimary,
                        checkedTrackColor = MaterialTheme.colorScheme.primary
                    )
                )
            }
        }
        
        items(ModelChannel.KEYS) { channel ->
            val scheduled = ModelChannel.songsAt(channels, channel, currentLocalHour(), startFromBeginning)
            val isOnAir = activeChannel == channel
            CardChannel(
                label = labelText(channelLabel(channel)),
                icon = channelIcon(channel),
                count = scheduled.size,
                isPlaying = isOnAir && isSongPlaying,
                isPreparing = isOnAir && isPreparingSong,
                onPlayClick = {
                    val playing = currentMedia
                    if (isOnAir && playing is ModelData.Song) {
                        // Already on air: hand the host the song it is holding so its own
                        // play/pause toggle runs, rather than restarting the channel.
                        onPlayMedia(playing)
                    } else if (scheduled.isNotEmpty()) {
                        ModelRepository.setActiveSongs(scheduled, channel)
                        onPlayMedia(scheduled.first())
                    }
                }
            )
        }
    }
}

/** One channel row: its name, how much it has on air this hour, and a play/pause button. */
@Composable
private fun CardChannel(
    label: String,
    icon: IconKey,
    count: Int,
    isPlaying: Boolean,
    isPreparing: Boolean,
    onPlayClick: () -> Unit
) {
    val scheme = MaterialTheme.colorScheme
    val isOffAir = count == 0

    Card(
        onClick = onPlayClick,
        enabled = !isOffAir,
        modifier = Modifier
            .fillMaxWidth()
            .padding(horizontal = 12.dp, vertical = 6.dp),
        colors = CardDefaults.cardColors(
            containerColor = scheme.surfaceContainer
        ),
        shape = RoundedCornerShape(8.dp)
    ) {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .padding(12.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            Icon(
                painter = iconPainter(icon),
                contentDescription = label,
                tint = scheme.primary,
                modifier = Modifier.size(48.dp)
            )

            Spacer(modifier = Modifier.width(12.dp))

            Column(modifier = Modifier.weight(1f)) {
                Text(
                    text = label,
                    color = if (isPlaying) scheme.primary else scheme.onSurface,
                    style = MaterialTheme.typography.titleMedium
                )
                Text(
                    text = when {
                        isOffAir -> labelText(LabelKey.CHANNEL_OFF_AIR)
                        isPreparing -> labelText(LabelKey.CHANNEL_TUNING_IN)
                        else -> "$count ${labelText(LabelKey.CHANNEL_ON_AIR_SUFFIX)}"
                    },
                    color = scheme.onSurfaceVariant,
                    style = MaterialTheme.typography.bodySmall
                )
            }

            if (isPreparing) {
                CircularProgressIndicator(
                    color = scheme.primary,
                    modifier = Modifier.size(24.dp),
                    strokeWidth = 2.5.dp
                )
            }
        }
    }
}

private fun channelLabel(channel: String): LabelKey = when (channel) {
    ModelChannel.BISTRO -> LabelKey.CHANNEL_BISTRO
    ModelChannel.CLUB -> LabelKey.CHANNEL_CLUB
    else -> LabelKey.CHANNEL_APERO
}

private fun channelIcon(channel: String): IconKey = when (channel) {
    ModelChannel.BISTRO -> IconKey.BEER
    ModelChannel.CLUB -> IconKey.COCKTAIL
    else -> IconKey.WINE
}
