package com.tregz.tremenz

import androidx.compose.animation.core.animateDpAsState
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.Column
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
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.ModalBottomSheet
import androidx.compose.material3.NavigationBar
import androidx.compose.material3.NavigationBarItem
import androidx.compose.material3.NavigationBarItemDefaults
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.material3.TopAppBar
import androidx.compose.material3.TopAppBarDefaults
import androidx.compose.runtime.Composable
import androidx.compose.runtime.SideEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.tregz.tremenz.io.audio.rememberAudioRouter
import com.tregz.tremenz.io.model.ModelData
import com.tregz.tremenz.io.notify.NotifyPlayback
import com.tregz.tremenz.io.player.PlayerMedia
import com.tregz.tremenz.ui.component.ContainerPlayer
import com.tregz.tremenz.ui.icon.IconKey
import com.tregz.tremenz.ui.icon.iconPainter
import com.tregz.tremenz.ui.label.LabelKey
import com.tregz.tremenz.ui.label.labelText
import com.tregz.tremenz.ui.media.MediaCast
import com.tregz.tremenz.ui.route.RouteKey
import com.tregz.tremenz.ui.route.routeSet
import com.tregz.tremenz.ui.screen.ScreenChannels
import com.tregz.tremenz.ui.screen.ScreenInfo
import com.tregz.tremenz.ui.screen.ScreenLibrary
import com.tregz.tremenz.ui.screen.ScreenTracks
import com.tregz.tremenz.ui.screen.isImmersiveLandscape
import com.tregz.tremenz.ui.screen.isLandscape
import com.tregz.tremenz.ui.screen.isTabConstrained
import com.tregz.tremenz.ui.screen.nextTabExpanded
import com.tregz.tremenz.ui.screen.playerHeight
import com.tregz.tremenz.ui.screen.tabContentHeight
import com.tregz.tremenz.ui.screen.tabTopPadding

/**
 * The app shell, shared by every target: the scaffold, the navigation bar, the persistent player
 * and the app wide dialogs.
 *
 * Which destinations appear is the one thing that differs per platform, and that lives behind
 * [routeSet] rather than in here — Android gets Playlists and Tracks, Web adds News, Photos and
 * Contact. The host supplies playback state and [onOpenLink]; nothing platform specific leaks in.
 */
@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun App(
    currentMedia: ModelData.Media?,
    player: PlayerMedia,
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
    fsNotification: NotifyPlayback?,
    hasAcceptedTerms: Boolean,
    onAcceptTerms: () -> Unit,
    // Carried over from ScreenApp, where it was already unused. Kept so the host contract does not
    // change in this phase; it wants a stop affordance in the shell, which Phase 5 can place.
    onStopPlayback: () -> Unit = {},
    onPlayMedia: (ModelData.Media) -> Unit,
    onOpenLink: (String) -> Unit = {},
    routes: List<RouteKey> = routeSet()
) {
    val scheme = MaterialTheme.colorScheme
    val router = rememberAudioRouter()

    var route by remember(routes) { mutableStateOf(routes.first()) }
    var showTermsDialog by remember { mutableStateOf(!hasAcceptedTerms) }
    var showOutputDialog by remember { mutableStateOf(false) }
    var trackDetails by remember { mutableStateOf<ModelData.Media?>(null) }
    var isInfoOpen by remember { mutableStateOf(false) }

    // Whether the content area is too short for a tab to be readable under the player, and whether
    // the tab is currently lifted over it. Measured in the scaffold body, read here because the
    // navigation bar is the other place a tab click can toggle the overlay.
    var canExpandTabs by remember { mutableStateOf(false) }
    var isTabExpanded by remember { mutableStateOf(false) }

    if (showTermsDialog) {
        AlertDialog(
            onDismissRequest = { },
            title = { Text(labelText(LabelKey.TERMS_TITLE)) },
            text = { Text(labelText(LabelKey.TERMS_MESSAGE)) },
            confirmButton = {
                TextButton(onClick = {
                    onAcceptTerms()
                    showTermsDialog = false
                }) {
                    Text("Agree")
                }
            }
        )
    }

    if (showOutputDialog) {
        val outputs = remember { router.outputs() }
        AlertDialog(
            onDismissRequest = { showOutputDialog = false },
            title = { Text(labelText(LabelKey.OUTPUT_TITLE)) },
            text = {
                LazyColumn(modifier = Modifier.fillMaxWidth()) {
                    items(outputs) { device ->
                        Text(
                            text = "${device.name} - ${device.type}",
                            modifier = Modifier
                                .fillMaxWidth()
                                .clickable {
                                    router.select(device)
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

    trackDetails?.let { selectedMedia ->
        SheetMediaDetails(
            media = selectedMedia,
            onDismiss = { trackDetails = null }
        )
    }

    // Rotating a phone is a request for full screen playback. A browser window is landscape almost
    // always, so the Web shell keeps its navigation instead — see isImmersiveLandscape().
    if (isLandscape() && isImmersiveLandscape()) {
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
        return
    }

    Scaffold(
        topBar = {
            TopAppBar(
                title = {
                    Text(
                        text = "Tremenz",
                        color = scheme.onPrimary,
                        fontWeight = FontWeight.Bold
                    )
                },
                colors = TopAppBarDefaults.topAppBarColors(
                    containerColor = scheme.primary
                ),
                actions = {
                    MediaCast(
                        isInfoOpen = isInfoOpen,
                        onInfoToggle = { isInfoOpen = !isInfoOpen },
                        modifier = Modifier
                            .padding(horizontal = 8.dp)
                            .size(24.dp)
                    )

                    // Audio Output Selection Menu
                    if (currentMedia is ModelData.Audio) {
                        IconButton(onClick = { showOutputDialog = true }) {
                            Icon(
                                painter = iconPainter(IconKey.OUTPUT),
                                contentDescription = "Output",
                                tint = scheme.onPrimary
                            )
                        }
                    }
                }
            )
        },
        bottomBar = {
            if (!isInfoOpen && routes.size > 1) {
                NavigationBar(
                    containerColor = scheme.surface,
                    contentColor = scheme.primary
                ) {
                    routes.forEach { destination ->
                        val title = labelText(destination.label)
                        NavigationBarItem(
                            selected = route == destination,
                            onClick = {
                                isTabExpanded = nextTabExpanded(
                                    canExpand = canExpandTabs,
                                    isExpanded = isTabExpanded,
                                    isSameTab = route == destination
                                )
                                route = destination
                            },
                            icon = {
                                Icon(
                                    painter = iconPainter(destination.icon),
                                    contentDescription = title
                                )
                            },
                            label = {
                                Text(
                                    text = title,
                                    fontWeight = FontWeight.Bold
                                )
                            },
                            colors = NavigationBarItemDefaults.colors(
                                selectedIconColor = scheme.primary,
                                selectedTextColor = scheme.primary,
                                indicatorColor = scheme.primary.copy(alpha = 0.2f),
                                unselectedIconColor = scheme.onSurfaceVariant,
                                unselectedTextColor = scheme.onSurfaceVariant
                            )
                        )
                    }
                }
            }
        }
    ) { innerPadding ->
        BoxWithConstraints(
            modifier = Modifier
                .fillMaxSize()
                .padding(innerPadding)
                .background(scheme.background)
        ) {
            val hasPlayer = !isInfoOpen && (route.hasPlayer || currentMedia != null)

            // The player is pinned to 16:9 across the full width. On all viewport heights, the
            // tab content can be expanded over the player or collapsed back to reveal it.
            SideEffect { canExpandTabs = hasPlayer }

            val topPadding by animateDpAsState(
                targetValue = tabTopPadding(
                    playerHeight = playerHeight(maxWidth, hasPlayer),
                    isExpanded = hasPlayer && isTabExpanded
                ),
                label = "TabTopPadding"
            )

            // 16:9 Video/Audio Player container. It stays mounted while browsing a page-only
            // destination so that navigating away does not tear down playback.
            if (hasPlayer) {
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
            }

            // Drawn over the player, opaque, and inset from the top by everything the player takes
            // until a tab click asks for the whole box. The player underneath is untouched either
            // way: same constraints, same composition, no remount.
            Box(
                modifier = Modifier
                    .fillMaxSize()
                    .padding(top = topPadding)
                    .background(scheme.background)
            ) {
                if (isInfoOpen) {
                    ScreenInfo(
                        onOpenLink = onOpenLink,
                        isConstrained = false,
                        isExpanded = isTabExpanded,
                        onExpandedChange = { isTabExpanded = it },
                        modifier = Modifier.fillMaxSize()
                    )
                } else {
                    when (route) {
                        RouteKey.MIXES -> ScreenLibrary(
                            currentMedia = currentMedia,
                            isVideoPlaying = isVideoPlaying,
                            isPreparingVideo = isPreparingVideo,
                            onPlayMedia = onPlayMedia,
                            onShowDetails = { trackDetails = it },
                            modifier = Modifier.fillMaxSize()
                        )

                        RouteKey.PLAYLISTS -> ScreenTracks(
                            currentMedia = currentMedia,
                            isSongPlaying = isSongPlaying,
                            isPreparingSong = isPreparingSong,
                            isContinuousMix = isContinuousMix,
                            onContinuousMixToggle = onContinuousMixToggle,
                            onPlayMedia = onPlayMedia,
                            onShowDetails = { trackDetails = it },
                            modifier = Modifier.fillMaxSize()
                        )

                        RouteKey.RADIO -> ScreenChannels(
                            currentMedia = currentMedia,
                            isSongPlaying = isSongPlaying,
                            isPreparingSong = isPreparingSong,
                            onPlayMedia = onPlayMedia,
                            modifier = Modifier.fillMaxSize()
                        )
                    }
                }
            }
        }
    }
}

/** Track listing and credits for the media a card's info button points at. */
@OptIn(ExperimentalMaterial3Api::class)
@Composable
private fun SheetMediaDetails(
    media: ModelData.Media,
    onDismiss: () -> Unit
) {
    val scheme = MaterialTheme.colorScheme

    ModalBottomSheet(onDismissRequest = onDismiss) {
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .padding(16.dp)
        ) {
            Text(
                text = media.toString(),
                fontSize = 20.sp,
                fontWeight = FontWeight.Bold,
                modifier = Modifier.padding(bottom = 8.dp)
            )
            Text(
                text = "Release Year: ${if (media.year > 0) media.year else "N/A"}",
                fontSize = 14.sp,
                color = scheme.outline,
                modifier = Modifier.padding(bottom = 8.dp)
            )
            if (media is ModelData.Song) {
                if (!media.featuring.isNullOrBlank()) {
                    Text(
                        text = "Featuring: ${media.featuring}",
                        fontSize = 14.sp,
                        color = scheme.onSurfaceVariant,
                        modifier = Modifier.padding(bottom = 4.dp)
                    )
                }
                if (!media.mixedBy.isNullOrBlank()) {
                    Text(
                        text = "Mixed by: ${media.mixedBy}",
                        fontSize = 14.sp,
                        color = scheme.onSurfaceVariant,
                        modifier = Modifier.padding(bottom = 4.dp)
                    )
                }
                if (!media.genre.isNullOrBlank()) {
                    Text(
                        text = "Genre: ${media.genre}",
                        fontSize = 14.sp,
                        color = scheme.onSurfaceVariant,
                        modifier = Modifier.padding(bottom = 4.dp)
                    )
                }
                Text(
                    text = "YouTube ID: ${media.id}",
                    fontSize = 12.sp,
                    color = scheme.outline,
                    modifier = Modifier.padding(top = 4.dp, bottom = 8.dp)
                )
            }
            if (media.list.isNotEmpty()) {
                HorizontalDivider()
                LazyColumn(
                    modifier = Modifier
                        .fillMaxWidth()
                        .heightIn(max = 400.dp)
                ) {
                    items(media.list) { track ->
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
                                color = scheme.outline
                            )
                        }
                        HorizontalDivider()
                    }
                }
            }
        }
    }
}
