package com.tregz.tremenz.ui.screen

import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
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

    var startFromBeginning by androidx.compose.runtime.remember { androidx.compose.runtime.mutableStateOf(false) }

    LazyColumn(modifier = modifier.fillMaxWidth()) {
        item {
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(horizontal = 16.dp, vertical = 8.dp),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = androidx.compose.foundation.layout.Arrangement.SpaceBetween
            ) {
                Text(
                    text = "Start from the beginning",
                    color = MaterialTheme.colorScheme.onBackground,
                    fontSize = 16.sp,
                    fontWeight = FontWeight.SemiBold
                )
                androidx.compose.material3.Switch(
                    checked = startFromBeginning,
                    onCheckedChange = { startFromBeginning = it },
                    colors = androidx.compose.material3.SwitchDefaults.colors(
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
        modifier = Modifier
            .fillMaxWidth()
            .padding(horizontal = 12.dp, vertical = 6.dp),
        colors = CardDefaults.cardColors(
            containerColor = Color(0xFF191418)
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
                    color = Color.White,
                    fontSize = 16.sp,
                    fontWeight = FontWeight.Bold
                )
                Text(
                    text = when {
                        isOffAir -> labelText(LabelKey.CHANNEL_OFF_AIR)
                        isPreparing -> "Tuning in…"
                        else -> "$count on air this hour"
                    },
                    color = Color.LightGray,
                    fontSize = 12.sp
                )
            }

            IconButton(
                onClick = onPlayClick,
                enabled = !isOffAir
            ) {
                Icon(
                    painter = iconPainter(if (isPlaying) IconKey.PAUSE else IconKey.PLAY),
                    contentDescription = if (isPlaying) "Pause" else "Play",
                    tint = if (isOffAir) Color.DarkGray else Color(0xFFBF0D00),
                    modifier = Modifier.size(32.dp)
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
