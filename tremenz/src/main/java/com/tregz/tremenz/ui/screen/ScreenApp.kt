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
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.FilterChip
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.ModalBottomSheet
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Tab
import androidx.compose.material3.TabRow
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
import androidx.compose.ui.Modifier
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
    fsNotification: NotifyService?,
    prefs: SharedPreferences,
    context: Context,
    onStopPlayback: () -> Unit,
    onPlayMedia: (ModelData.Media) -> Unit
) {
    val configuration = LocalConfiguration.current
    val isLandscape = configuration.orientation == Configuration.ORIENTATION_LANDSCAPE

    val itemsList by ModelRepository.LIVE.observeAsState(initial = emptyList())

    var showTermsDialog by remember { mutableStateOf(!prefs.getBoolean("terms", false)) }
    var showOutputDialog by remember { mutableStateOf(false) }
    var showTrackDetailsSheet by remember { mutableStateOf<ModelData.Media?>(null) }

    var selectedTab by remember { mutableStateOf(0) } // 0 for Audio, 1 for Video

    // Section filter selections
    var isAperoFiltered by remember { mutableStateOf(false) }
    var isBistroFiltered by remember { mutableStateOf(false) }
    var isClubFiltered by remember { mutableStateOf(false) }

    // Setup filter selection changes on sections
    ModelRepository.APERO.isSelected = isAperoFiltered
    ModelRepository.BISTRO.isSelected = isBistroFiltered
    ModelRepository.CLUB.isSelected = isClubFiltered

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
                    text = "Release Year: ${selectedMedia.year}",
                    fontSize = 14.sp,
                    color = Color.Gray,
                    modifier = Modifier.padding(bottom = 16.dp)
                )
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
                    fsNotification = fsNotification,
                    modifier = Modifier
                        .fillMaxWidth()
                        .aspectRatio(16f / 9f)
                )

                // Navigation Tabs: Audio & Video
                TabRow(
                    selectedTabIndex = selectedTab,
                    containerColor = Color(0xFF1E171B),
                    contentColor = Color(0xFFBF0D00)
                ) {
                    Tab(
                        selected = selectedTab == 0,
                        onClick = { selectedTab = 0 },
                        text = {
                            Text(
                                "Audio",
                                fontSize = 16.sp,
                                fontWeight = FontWeight.Bold
                            )
                        },
                        icon = {
                            Icon(
                                painterResource(R.drawable.ic_library_music),
                                contentDescription = "Audio"
                            )
                        }
                    )
                    Tab(
                        selected = selectedTab == 1,
                        onClick = { selectedTab = 1 },
                        text = {
                            Text(
                                "Video",
                                fontSize = 16.sp,
                                fontWeight = FontWeight.Bold
                            )
                        },
                        icon = {
                            Icon(
                                painterResource(R.drawable.ic_library_video),
                                contentDescription = "Video"
                            )
                        }
                    )
                }

                // Section filter chips
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(8.dp),
                    horizontalArrangement = Arrangement.SpaceEvenly
                ) {
                    FilterChip(
                        selected = !isAperoFiltered,
                        onClick = { isAperoFiltered = !isAperoFiltered },
                        label = { Text("Apero") },
                        leadingIcon = {
                            Icon(
                                painterResource(R.drawable.ic_wine),
                                contentDescription = "Apero"
                            )
                        }
                    )
                    FilterChip(
                        selected = !isBistroFiltered,
                        onClick = { isBistroFiltered = !isBistroFiltered },
                        label = { Text("Bistro") },
                        leadingIcon = {
                            Icon(
                                painterResource(R.drawable.ic_beer),
                                contentDescription = "Bistro"
                            )
                        }
                    )
                    FilterChip(
                        selected = !isClubFiltered,
                        onClick = { isClubFiltered = !isClubFiltered },
                        label = { Text("Club") },
                        leadingIcon = {
                            Icon(
                                painterResource(R.drawable.ic_cocktail),
                                contentDescription = "Club"
                            )
                        }
                    )
                }

                // Filtered list of media files
                val filteredItems = remember(
                    itemsList,
                    selectedTab,
                    isAperoFiltered,
                    isBistroFiltered,
                    isClubFiltered
                ) {
                    var list = if (selectedTab == 0) {
                        itemsList.filter { it is ModelData.Audio }
                    } else {
                        itemsList.filter { it is ModelData.Video }
                    }

                    if (isAperoFiltered) {
                        list =
                            list.filter { it.genre?.lowercase() != ModelRepository.APERO.genre.lowercase() }
                    }
                    if (isBistroFiltered) {
                        list =
                            list.filter { it.genre?.lowercase() != ModelRepository.BISTRO.genre.lowercase() }
                    }
                    if (isClubFiltered) {
                        list =
                            list.filter { it.genre?.lowercase() != ModelRepository.CLUB.genre.lowercase() }
                    }

                    list.sortedWith(
                        compareBy(
                            { it.genre?.lowercase() },
                            { it !is ModelData.Section },
                            { it.name }
                        )
                    )
                }

                Log.d("ScreenApp", "Filtered items: ${filteredItems.size}")

                LazyColumn(
                    modifier = Modifier
                        .fillMaxWidth()
                        .weight(1f)
                ) {
                    items(filteredItems) { item ->
                        if (item is ModelData.Media) {
                            CardMedia(
                                media = item,
                                isPlaying = currentMedia == item,
                                onPlayClick = {
                                    if (currentMedia == item) {
                                        onStopPlayback()
                                    } else {
                                        onPlayMedia(item)
                                    }
                                },
                                onInfoClick = {
                                    showTrackDetailsSheet = item
                                }
                            )
                        }
                    }
                }
            }
        }
    }
}
