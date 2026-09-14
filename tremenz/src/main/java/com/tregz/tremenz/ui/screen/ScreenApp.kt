package com.tregz.tremenz.ui.screen

import android.content.Context
import android.content.SharedPreferences
import android.content.res.Configuration
import android.util.Log
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.aspectRatio
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.ExpandLess
import androidx.compose.material.icons.filled.ExpandMore
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.ModalBottomSheet
import androidx.compose.material3.NavigationBar
import androidx.compose.material3.NavigationBarItem
import androidx.compose.material3.NavigationBarItemDefaults
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Switch
import androidx.compose.material3.SwitchDefaults
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.material3.TopAppBar
import androidx.compose.material3.TopAppBarDefaults
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.livedata.observeAsState
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalConfiguration
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.compose.ui.viewinterop.AndroidView
import androidx.core.content.edit
import androidx.mediarouter.app.MediaRouteButton
import com.google.android.gms.cast.framework.CastButtonFactory
import com.tregz.tremenz.R
import com.tregz.tremenz.io.audio.AudioHelper
import com.tregz.tremenz.io.audio.output
import com.tregz.tremenz.io.audio.outputs
import com.tregz.tremenz.io.audio.typeName
import com.tregz.tremenz.io.cloud.FirebaseCloud
import com.tregz.tremenz.io.model.ModelData
import com.tregz.tremenz.io.model.ModelRepository
import com.tregz.tremenz.io.notify.NotifyService
import com.tregz.tremenz.io.player.PlayerVideo
import com.tregz.tremenz.ui.component.CardMedia
import com.tregz.tremenz.ui.component.ContainerPlayer

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun ScreenApp(
    currentMedia: ModelData.Media?,
    player: PlayerVideo,
    isPreparingVideo: Boolean,
    isVideoPlaying: Boolean,
    onVideoPlayToggle: (Boolean) -> Unit,
    isPreparingSong: Boolean = false,
    isSongPlaying: Boolean = false,
    onSongPlayToggle: (Boolean) -> Unit = {},
    onSongStateChange: (Int) -> Unit = {},
    onSongError: (Int) -> Unit = {},
    onSongEnding: () -> Unit = {},
    onSongAdDetected: () -> Unit = {},
    isContinuousMix: Boolean = true,
    onContinuousMixToggle: (Boolean) -> Unit = {},
    fsNotification: NotifyService?,
    prefs: SharedPreferences,
    context: Context,
    onStopPlayback: () -> Unit,
    onPlayMedia: (ModelData.Media) -> Unit
) {
    val configuration = LocalConfiguration.current
    val isLandscape = configuration.orientation == Configuration.ORIENTATION_LANDSCAPE

    val itemsList by ModelRepository.LIVE.observeAsState(initial = emptyList())
    val songsList by ModelRepository.SONGS_LIVE.observeAsState(initial = emptyList())

    var showTermsDialog by remember { mutableStateOf(!prefs.getBoolean("terms", false)) }
    var showOutputDialog by remember { mutableStateOf(false) }
    var showTrackDetailsSheet by remember { mutableStateOf<ModelData.Media?>(null) }

    var selectedTab by remember { mutableStateOf(0) } // 0 for Playlists, 1 for Tracks
    var isAudioOnly by remember { mutableStateOf(false) }

    var isAperoExpanded by remember { mutableStateOf(true) }
    var isBistroExpanded by remember { mutableStateOf(true) }
    var isClubExpanded by remember { mutableStateOf(true) }

    if (showTermsDialog) {
        AlertDialog(
            onDismissRequest = { },
            title = { Text(stringResource(R.string.terms_title)) },
            text = { Text(stringResource(R.string.terms_message)) },
            confirmButton = {
                TextButton(onClick = {
                    prefs.edit { putBoolean("terms", true) }
                    showTermsDialog = false
                }) {
                    Text("Agree")
                }
            }
        )
    }

    if (showOutputDialog) {
        val outputs = AudioHelper.getAudioManager(LocalContext.current)?.outputs ?: emptyList()
        AlertDialog(
            onDismissRequest = { showOutputDialog = false },
            title = { Text(stringResource(R.string.output_title)) },
            text = {
                LazyColumn(modifier = Modifier.fillMaxWidth()) {
                    items(outputs) { device ->
                        Text(
                            text = "${device.productName} - ${device.typeName}",
                            modifier = Modifier
                                .fillMaxWidth()
                                .clickable {
                                    AudioHelper.getAudioManager(context)?.output = device
                                    showOutputDialog = false
                                }
                                .padding(vertical = 12.dp, horizontal = 8.dp),
                            fontSize = 16.sp
                        )
                    }
                }
            },
            confirmButton = {
                TextButton(onClick = { showOutputDialog = false }) {
                    Text("Cancel")
                }
            }
        )
    }

    if (showTrackDetailsSheet != null) {
        val selectedMedia = showTrackDetailsSheet!!
        ModalBottomSheet(
            onDismissRequest = { showTrackDetailsSheet = null }
        ) {
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(16.dp)
            ) {
                Text(
                    text = selectedMedia.toString(),
                    fontSize = 20.sp,
                    fontWeight = FontWeight.Bold,
                    modifier = Modifier.padding(bottom = 8.dp)
                )
                Text(
                    text = "Release Year: ${if (selectedMedia.year > 0) selectedMedia.year else "N/A"}",
                    fontSize = 14.sp,
                    color = Color.Gray,
                    modifier = Modifier.padding(bottom = 8.dp)
                )
                if (selectedMedia is ModelData.Song) {
                    if (!selectedMedia.featuring.isNullOrBlank()) {
                        Text(
                            text = "Featuring: ${selectedMedia.featuring}",
                            fontSize = 14.sp,
                            color = Color.LightGray,
                            modifier = Modifier.padding(bottom = 4.dp)
                        )
                    }
                    if (!selectedMedia.mixedBy.isNullOrBlank()) {
                        Text(
                            text = "Mixed by: ${selectedMedia.mixedBy}",
                            fontSize = 14.sp,
                            color = Color.LightGray,
                            modifier = Modifier.padding(bottom = 4.dp)
                        )
                    }
                    if (!selectedMedia.genre.isNullOrBlank()) {
                        Text(
                            text = "Genre: ${selectedMedia.genre}",
                            fontSize = 14.sp,
                            color = Color.LightGray,
                            modifier = Modifier.padding(bottom = 4.dp)
                        )
                    }
                    Text(
                        text = "YouTube ID: ${selectedMedia.id}",
                        fontSize = 12.sp,
                        color = Color.Gray,
                        modifier = Modifier.padding(top = 4.dp, bottom = 8.dp)
                    )
                }
                if (selectedMedia.list.isNotEmpty()) {
                    HorizontalDivider()
                    LazyColumn(
                    modifier = Modifier
                        .fillMaxWidth()
                        .heightIn(max = 400.dp)
                ) {
                    items(selectedMedia.list) { track ->
                        Column(
                            modifier = Modifier
                                .fillMaxWidth()
                                .padding(vertical = 8.dp)
                        ) {
                            Text(
                                text = track.name,
                                fontWeight = FontWeight.SemiBold,
                                fontSize = 16.sp
                            )
                            Text(
                                text = track.author,
                                fontSize = 14.sp,
                                color = Color.Gray
                            )
                        }
                        HorizontalDivider()
                    }
                }
                }
            }
        }
    }

    if (isLandscape) {
        // Full screen landscape video playback
        Box(
            modifier = Modifier
                .fillMaxSize()
                .background(Color.Black)
        ) {
            ContainerPlayer(
                mediaItem = currentMedia,
                player = player,
                isPreparingVideo = isPreparingVideo,
                isVideoPlaying = isVideoPlaying,
                onVideoPlayToggle = onVideoPlayToggle,
                isPreparingSong = isPreparingSong,
                isSongPlaying = isSongPlaying,
                onSongPlayToggle = onSongPlayToggle,
                onSongStateChange = onSongStateChange,
                onSongError = onSongError,
                onSongEnding = onSongEnding,
                onSongAdDetected = onSongAdDetected,
                fsNotification = fsNotification,
                modifier = Modifier.fillMaxSize()
            )
        }
    } else {
        Scaffold(
            topBar = {
                TopAppBar(
                    title = {
                        Text(
                            text = "Tremenz",
                            color = Color.White,
                            fontWeight = FontWeight.Bold
                        )
                    },
                    colors = TopAppBarDefaults.topAppBarColors(
                        containerColor = Color(0xFFBF0D00)
                    ),
                    actions = {
                        // Cast Media Button
                        AndroidView(
                            factory = { ctx ->
                                MediaRouteButton(ctx).apply {
                                    CastButtonFactory.setUpMediaRouteButton(ctx, this)
                                }
                            },
                            modifier = Modifier
                                .padding(horizontal = 8.dp)
                                .size(24.dp)
                        )

                        // Audio Output Selection Menu
                        if (currentMedia is ModelData.Audio) {
                            IconButton(onClick = { showOutputDialog = true }) {
                                Icon(
                                    painter = painterResource(R.drawable.ic_media_output),
                                    contentDescription = "Output",
                                    tint = Color.White
                                )
                            }
                        }
                    }
                )
            },
            bottomBar = {
                NavigationBar(
                    containerColor = Color(0xFF1E171B),
                    contentColor = Color(0xFFBF0D00)
                ) {
                    NavigationBarItem(
                        selected = selectedTab == 0,
                        onClick = { selectedTab = 0 },
                        icon = {
                            Icon(
                                painter = painterResource(R.drawable.ic_library_music),
                                contentDescription = "Playlists"
                            )
                        },
                        label = {
                            Text(
                                text = "Playlists",
                                fontWeight = FontWeight.Bold
                            )
                        },
                        colors = NavigationBarItemDefaults.colors(
                            selectedIconColor = Color(0xFFBF0D00),
                            selectedTextColor = Color(0xFFBF0D00),
                            indicatorColor = Color(0xFFBF0D00).copy(alpha = 0.2f),
                            unselectedIconColor = Color.LightGray,
                            unselectedTextColor = Color.LightGray
                        )
                    )
                    NavigationBarItem(
                        selected = selectedTab == 1,
                        onClick = { selectedTab = 1 },
                        icon = {
                            Icon(
                                painter = painterResource(R.drawable.ic_library_video),
                                contentDescription = "Tracks"
                            )
                        },
                        label = {
                            Text(
                                text = "Tracks",
                                fontWeight = FontWeight.Bold
                            )
                        },
                        colors = NavigationBarItemDefaults.colors(
                            selectedIconColor = Color(0xFFBF0D00),
                            selectedTextColor = Color(0xFFBF0D00),
                            indicatorColor = Color(0xFFBF0D00).copy(alpha = 0.2f),
                            unselectedIconColor = Color.LightGray,
                            unselectedTextColor = Color.LightGray
                        )
                    )
                }
            }
        ) { innerPadding ->
            Column(
                modifier = Modifier
                    .fillMaxSize()
                    .padding(innerPadding)
                    .background(Color(0xFF0B080A))
            ) {
                // 16:9 Video/Audio Player container
                ContainerPlayer(
                    mediaItem = currentMedia,
                    player = player,
                    isPreparingVideo = isPreparingVideo,
                    isVideoPlaying = isVideoPlaying,
                    onVideoPlayToggle = onVideoPlayToggle,
                    isPreparingSong = isPreparingSong,
                    isSongPlaying = isSongPlaying,
                    onSongPlayToggle = onSongPlayToggle,
                    onSongStateChange = onSongStateChange,
                    onSongError = onSongError,
                    onSongEnding = onSongEnding,
                    onSongAdDetected = onSongAdDetected,
                    fsNotification = fsNotification,
                    modifier = Modifier
                        .fillMaxWidth()
                        .aspectRatio(16f / 9f)
                )

                if (selectedTab == 0) {
                    // Filter playlists by audio only switch
                    val currentPlaylists = remember(itemsList, isAudioOnly) {
                        if (isAudioOnly) {
                            itemsList.filterIsInstance<ModelData.Audio>()
                        } else {
                            itemsList.filterIsInstance<ModelData.Video>()
                        }
                    }

                    val aperoPlaylists = remember(currentPlaylists) {
                        currentPlaylists.filter {
                            it.genre.equals(FirebaseCloud.Path.APERO.lowercase(), ignoreCase = true)
                        }
                    }
                    val bistroPlaylists = remember(currentPlaylists) {
                        currentPlaylists.filter {
                            it.genre.equals(FirebaseCloud.Path.BISTRO.lowercase(), ignoreCase = true)
                        }
                    }
                    val clubPlaylists = remember(currentPlaylists) {
                        currentPlaylists.filter {
                            it.genre.equals(FirebaseCloud.Path.CLUB.lowercase(), ignoreCase = true)
                        }
                    }

                    LazyColumn(
                        modifier = Modifier
                            .fillMaxWidth()
                            .weight(1f)
                    ) {
                        // Header: Audio only switch
                        item {
                            Row(
                                modifier = Modifier
                                    .fillMaxWidth()
                                    .padding(horizontal = 16.dp, vertical = 8.dp),
                                verticalAlignment = Alignment.CenterVertically,
                                horizontalArrangement = Arrangement.SpaceBetween
                            ) {
                                Text(
                                    text = "Audio only",
                                    color = Color.White,
                                    fontSize = 16.sp,
                                    fontWeight = FontWeight.SemiBold
                                )
                                Switch(
                                    checked = isAudioOnly,
                                    onCheckedChange = { isAudioOnly = it },
                                    colors = SwitchDefaults.colors(
                                        checkedThumbColor = Color.White,
                                        checkedTrackColor = Color(0xFFBF0D00)
                                    )
                                )
                            }
                        }

                        // Section 1: Apero
                        item {
                            SectionHeaderRow(
                                title = "Apero",
                                iconRes = R.drawable.ic_wine,
                                count = aperoPlaylists.size,
                                isExpanded = isAperoExpanded,
                                onClick = { isAperoExpanded = !isAperoExpanded }
                            )
                        }
                        if (isAperoExpanded) {
                            items(aperoPlaylists) { item ->
                                CardMedia(
                                    media = item,
                                    isPlaying = currentMedia == item && (if (item is ModelData.Video) isVideoPlaying else true),
                                    isPreparing = currentMedia == item && item is ModelData.Video && isPreparingVideo,
                                    onPlayClick = {
                                        onPlayMedia(item)
                                    },
                                    onInfoClick = {
                                        showTrackDetailsSheet = item
                                    }
                                )
                            }
                        }

                        // Section 2: Bistro
                        item {
                            SectionHeaderRow(
                                title = "Bistro",
                                iconRes = R.drawable.ic_beer,
                                count = bistroPlaylists.size,
                                isExpanded = isBistroExpanded,
                                onClick = { isBistroExpanded = !isBistroExpanded }
                            )
                        }
                        if (isBistroExpanded) {
                            items(bistroPlaylists) { item ->
                                CardMedia(
                                    media = item,
                                    isPlaying = currentMedia == item && (if (item is ModelData.Video) isVideoPlaying else true),
                                    isPreparing = currentMedia == item && item is ModelData.Video && isPreparingVideo,
                                    onPlayClick = {
                                        onPlayMedia(item)
                                    },
                                    onInfoClick = {
                                        showTrackDetailsSheet = item
                                    }
                                )
                            }
                        }

                        // Section 3: Club
                        item {
                            SectionHeaderRow(
                                title = "Club",
                                iconRes = R.drawable.ic_cocktail,
                                count = clubPlaylists.size,
                                isExpanded = isClubExpanded,
                                onClick = { isClubExpanded = !isClubExpanded }
                            )
                        }
                        if (isClubExpanded) {
                            items(clubPlaylists) { item ->
                                CardMedia(
                                    media = item,
                                    isPlaying = currentMedia == item && (if (item is ModelData.Video) isVideoPlaying else true),
                                    isPreparing = currentMedia == item && item is ModelData.Video && isPreparingVideo,
                                    onPlayClick = {
                                        onPlayMedia(item)
                                    },
                                    onInfoClick = {
                                        showTrackDetailsSheet = item
                                    }
                                )
                            }
                        }
                    }
                } else {
                    // Tracks Tab: miksing-export.json videos
                    LazyColumn(
                        modifier = Modifier
                            .fillMaxWidth()
                            .weight(1f)
                    ) {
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
                                    color = Color.White,
                                    fontSize = 16.sp,
                                    fontWeight = FontWeight.SemiBold
                                )
                                Switch(
                                    checked = isContinuousMix,
                                    onCheckedChange = onContinuousMixToggle,
                                    colors = SwitchDefaults.colors(
                                        checkedThumbColor = Color.White,
                                        checkedTrackColor = Color(0xFFBF0D00)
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
                                    onPlayMedia(song)
                                },
                                onInfoClick = {
                                    showTrackDetailsSheet = song
                                }
                            )
                        }
                    }
                }
            }
        }
    }
}

@Composable
private fun SectionHeaderRow(
    title: String,
    iconRes: Int,
    count: Int,
    isExpanded: Boolean,
    onClick: () -> Unit
) {
    Row(
        modifier = Modifier
            .fillMaxWidth()
            .padding(horizontal = 12.dp, vertical = 4.dp)
            .clip(RoundedCornerShape(8.dp))
            .background(Color(0xFF231A20))
            .clickable(onClick = onClick)
            .padding(horizontal = 16.dp, vertical = 12.dp),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.SpaceBetween
    ) {
        Row(
            verticalAlignment = Alignment.CenterVertically
        ) {
            Icon(
                painter = painterResource(iconRes),
                contentDescription = title,
                tint = Color(0xFFBF0D00),
                modifier = Modifier.size(24.dp)
            )
            Spacer(modifier = Modifier.width(12.dp))
            Text(
                text = title,
                color = Color.White,
                fontSize = 18.sp,
                fontWeight = FontWeight.Bold
            )
            Spacer(modifier = Modifier.width(8.dp))
            Text(
                text = "($count)",
                color = Color.Gray,
                fontSize = 14.sp
            )
        }
        Icon(
            imageVector = if (isExpanded) Icons.Default.ExpandLess else Icons.Default.ExpandMore,
            contentDescription = if (isExpanded) "Collapse" else "Expand",
            tint = Color.LightGray
        )
    }
}
