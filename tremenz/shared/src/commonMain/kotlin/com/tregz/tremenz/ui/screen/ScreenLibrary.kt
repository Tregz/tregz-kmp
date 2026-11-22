package com.tregz.tremenz.ui.screen

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.WindowInsets
import androidx.compose.foundation.layout.ime
import androidx.compose.foundation.layout.imePadding
import androidx.compose.foundation.text.input.TextFieldState
import androidx.compose.foundation.text.input.clearText
import androidx.compose.foundation.text.input.rememberTextFieldState
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.IconButton
import androidx.compose.material3.SearchBarDefaults
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.rememberUpdatedState
import androidx.compose.ui.focus.onFocusChanged
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.platform.LocalFocusManager
import androidx.compose.ui.text.style.TextOverflow
import com.tregz.tremenz.ui.route.hasSearch
import com.tregz.tremenz.ui.route.hasSettings
import com.tregz.tremenz.ui.route.isAndroid
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.PaddingValues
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
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.foundation.selection.toggleable
import androidx.compose.ui.semantics.Role
import androidx.compose.material3.Surface
import androidx.compose.material3.Switch
import androidx.compose.material3.SwitchDefaults
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.tooling.preview.Preview
import androidx.compose.ui.unit.dp
import com.tregz.tremenz.io.cloud.CloudPath
import com.tregz.tremenz.io.model.ModelData
import com.tregz.tremenz.io.model.ModelRepository
import com.tregz.tremenz.ui.component.CardMedia
import com.tregz.tremenz.ui.component.StatusNotice
import com.tregz.tremenz.ui.display.rememberToast
import com.tregz.tremenz.ui.icon.IconKey
import com.tregz.tremenz.ui.icon.iconPainter
import com.tregz.tremenz.ui.label.LabelKey
import com.tregz.tremenz.ui.label.labelText
import com.tregz.tremenz.ui.theme.TregzTheme

/**
 * The Playlists destination: the Apero / Bistro / Club catalogue, filtered to either its audio or
 * its video variant.
 */
@Composable
fun ScreenLibrary(
    currentMedia: ModelData.Media?,
    isVideoPlaying: Boolean,
    isPreparingVideo: Boolean,
    onPlayMedia: (ModelData.Media) -> Unit,
    onOpenLink: (String) -> Unit = {},
    onSearchFocusChange: (Boolean) -> Unit = {},
    modifier: Modifier = Modifier,
    isAudioOnly: Boolean = false,
    onAudioOnlyChange: (Boolean) -> Unit = {},
    showAudioOnly: Boolean = !hasSettings(),
    isSearchable: Boolean = hasSearch()
) {
    val scheme = MaterialTheme.colorScheme
    val focusManager = LocalFocusManager.current
    // Playing a result drops the search focus, which hides the keyboard and uncovers the player.
    val playMedia: (ModelData.Media) -> Unit = { media ->
        focusManager.clearFocus()
        onPlayMedia(media)
    }
    val itemsList by ModelRepository.LIVE.collectAsState()
    val status by ModelRepository.MIXES_STATUS.collectAsState()

    val searchTextState = rememberTextFieldState()
    val query = searchTextState.text.toString()
    var isSortedAlphabetically by rememberSaveable { mutableStateOf(false) }
    var isAperoExpanded by rememberSaveable { mutableStateOf(true) }
    var isBistroExpanded by rememberSaveable { mutableStateOf(true) }
    var isClubExpanded by rememberSaveable { mutableStateOf(true) }
    var isOtherExpanded by rememberSaveable { mutableStateOf(true) }

    // Filter playlists by audio only switch, then by the search query, then sort
    val currentPlaylists = remember(itemsList, isAudioOnly, query, isSortedAlphabetically) {
        val filtered = if (isAudioOnly) {
            itemsList.filterIsInstance<ModelData.Audio>()
        } else {
            itemsList.filterIsInstance<ModelData.Video>()
        }.filter { it.matches(query) }
        if (isSortedAlphabetically) {
            filtered.sortedWith(compareBy<ModelData.Media> { it.name.lowercase() }.thenByDescending { it.year })
        } else {
            filtered.sortedWith(compareByDescending<ModelData.Media> { it.year }.thenBy { it.name.lowercase() })
        }
    }

    val aperoPlaylists = remember(currentPlaylists) {
        currentPlaylists.filter {
            it.genre.equals(CloudPath.APERO.name, ignoreCase = true)
        }
    }
    val bistroPlaylists = remember(currentPlaylists) {
        currentPlaylists.filter {
            it.genre.equals(CloudPath.BISTRO.name, ignoreCase = true)
        }
    }
    val clubPlaylists = remember(currentPlaylists) {
        currentPlaylists.filter {
            it.genre.equals(CloudPath.CLUB.name, ignoreCase = true)
        }
    }
    // A collection the sections do not know would otherwise vanish without a trace.
    val otherPlaylists = remember(currentPlaylists) {
        currentPlaylists.filter { media ->
            CloudPath.entries.none { media.genre.equals(it.name, ignoreCase = true) }
        }
    }
    val hasMedia = remember(itemsList) { itemsList.any { it is ModelData.Media } }

    // A match hidden in a collapsed section would look like no match at all. Collapsing it again
    // still works until the query or the results change.
    LaunchedEffect(aperoPlaylists, bistroPlaylists, clubPlaylists, otherPlaylists) {
        if (query.isBlank()) return@LaunchedEffect
        if (aperoPlaylists.isNotEmpty()) isAperoExpanded = true
        if (bistroPlaylists.isNotEmpty()) isBistroExpanded = true
        if (clubPlaylists.isNotEmpty()) isClubExpanded = true
        if (otherPlaylists.isNotEmpty()) isOtherExpanded = true
    }

    Column(modifier = modifier) {
        // Cards stay one per row until the pane can hold two of them side by side.
        LazyVerticalGrid(
            columns = GridCells.Adaptive(minSize = 400.dp),
            contentPadding = PaddingValues(top = if (isAndroid()) 8.dp else 0.dp),
            modifier = Modifier
                .weight(1f)
                .fillMaxWidth()
                .wrapContentWidth(Alignment.CenterHorizontally)
                .widthIn(max = 1200.dp)
        ) {
            // Header: Audio only switch (shown inline on Web; Android moves it to Settings)
            if (showAudioOnly) {
                item(span = { GridItemSpan(maxLineSpan) }) {
                    Row(
                        modifier = Modifier
                            .fillMaxWidth()
                            .toggleable(
                                value = isAudioOnly,
                                role = Role.Switch,
                                onValueChange = onAudioOnlyChange
                            )
                            .padding(horizontal = 16.dp, vertical = 8.dp),
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.SpaceBetween
                    ) {
                        Text(
                            text = labelText(LabelKey.CONTROL_AUDIO_ONLY),
                            color = scheme.onBackground,
                            style = MaterialTheme.typography.titleMedium
                        )
                        Switch(
                            checked = isAudioOnly,
                            onCheckedChange = null,
                            colors = SwitchDefaults.colors(
                                checkedThumbColor = scheme.onPrimary,
                                checkedTrackColor = scheme.primary
                            )
                        )
                    }
                }
            }

            // Nothing to list yet: say whether it is still loading, failed or simply empty.
            if (!hasMedia) {
                item(span = { GridItemSpan(maxLineSpan) }) {
                    StatusNotice(status = status, onRetry = ModelRepository::retry)
                }
            }

            // Section 1: Apero
            item(span = { GridItemSpan(maxLineSpan) }) {
                SectionHeaderRow(
                    title = labelText(LabelKey.CHANNEL_APERO),
                    icon = IconKey.WINE,
                    count = aperoPlaylists.size,
                    isExpanded = isAperoExpanded,
                    onClick = { isAperoExpanded = !isAperoExpanded }
                )
            }
            if (isAperoExpanded) {
                items(aperoPlaylists, key = { playlistKey(it) }) { item ->
                    PlaylistCard(item, currentMedia, isVideoPlaying, isPreparingVideo, playMedia, onOpenLink)
                }
            }

            // Section 2: Bistro
            item(span = { GridItemSpan(maxLineSpan) }) {
                SectionHeaderRow(
                    title = labelText(LabelKey.CHANNEL_BISTRO),
                    icon = IconKey.BEER,
                    count = bistroPlaylists.size,
                    isExpanded = isBistroExpanded,
                    onClick = { isBistroExpanded = !isBistroExpanded }
                )
            }
            if (isBistroExpanded) {
                items(bistroPlaylists, key = { playlistKey(it) }) { item ->
                    PlaylistCard(item, currentMedia, isVideoPlaying, isPreparingVideo, playMedia, onOpenLink)
                }
            }

            // Section 3: Club
            item(span = { GridItemSpan(maxLineSpan) }) {
                SectionHeaderRow(
                    title = labelText(LabelKey.CHANNEL_CLUB),
                    icon = IconKey.COCKTAIL,
                    count = clubPlaylists.size,
                    isExpanded = isClubExpanded,
                    onClick = { isClubExpanded = !isClubExpanded }
                )
            }
            if (isClubExpanded) {
                items(clubPlaylists, key = { playlistKey(it) }) { item ->
                    PlaylistCard(item, currentMedia, isVideoPlaying, isPreparingVideo, playMedia, onOpenLink)
                }
            }

            // Section 4: whatever the three above do not claim
            if (otherPlaylists.isNotEmpty()) {
                item(span = { GridItemSpan(maxLineSpan) }) {
                    SectionHeaderRow(
                        title = labelText(LabelKey.CHANNEL_OTHER),
                        icon = IconKey.MUSIC,
                        count = otherPlaylists.size,
                        isExpanded = isOtherExpanded,
                        onClick = { isOtherExpanded = !isOtherExpanded }
                    )
                }
                if (isOtherExpanded) {
                    items(otherPlaylists, key = { playlistKey(it) }) { item ->
                        PlaylistCard(item, currentMedia, isVideoPlaying, isPreparingVideo, playMedia, onOpenLink)
                    }
                }
            }
        }

        if (isSearchable) {
            LibrarySearch(
                textFieldState = searchTextState,
                onFocusChange = onSearchFocusChange,
                isAudioOnly = isAudioOnly,
                onAudioOnlyChange = onAudioOnlyChange,
                isSortedAlphabetically = isSortedAlphabetically,
                onSortToggle = { isSortedAlphabetically = !isSortedAlphabetically },
                modifier = Modifier
                    .fillMaxWidth()
                    .imePadding()
                    .padding(horizontal = 4.dp, vertical = 8.dp)
            )
        }
    }
}

/**
 * Bottom search bar anchored above the soft keyboard: the results are the filtered list above it,
 * so the bar never jumps to the top of the screen.
 */
@OptIn(ExperimentalMaterial3Api::class)
@Composable
private fun LibrarySearch(
    textFieldState: TextFieldState,
    onFocusChange: (Boolean) -> Unit,
    isAudioOnly: Boolean,
    onAudioOnlyChange: (Boolean) -> Unit,
    isSortedAlphabetically: Boolean,
    onSortToggle: () -> Unit,
    modifier: Modifier = Modifier
) {
    val focusManager = LocalFocusManager.current
    val showToast = rememberToast()
    val audioOnlyOnText = labelText(LabelKey.AUDIO_ONLY_ON)
    val audioOnlyOffText = labelText(LabelKey.AUDIO_ONLY_OFF)
    val latestOnFocusChange by rememberUpdatedState(onFocusChange)
    var hasFocus by remember { mutableStateOf(false) }

    // Back closes the keyboard but leaves the field focused; let the focus go with it so the
    // player the results were covering comes back.
    val isImeOpen = WindowInsets.ime.getBottom(LocalDensity.current) > 0
    var wasImeOpen by remember { mutableStateOf(false) }
    LaunchedEffect(isImeOpen) {
        if (wasImeOpen && !isImeOpen && hasFocus) focusManager.clearFocus()
        wasImeOpen = isImeOpen
    }
    // Leaving the Mixes tab while typing never delivers a focus loss.
    DisposableEffect(Unit) {
        onDispose { latestOnFocusChange(false) }
    }

    val clearButton: (@Composable () -> Unit)? = if (textFieldState.text.isEmpty()) null else {
        {
            IconButton(onClick = { textFieldState.clearText() }) {
                Icon(
                    painter = iconPainter(IconKey.CLEAR),
                    contentDescription = labelText(LabelKey.ACTION_CLEAR)
                )
            }
        }
    }

    Row(
        modifier = modifier,
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.spacedBy(4.dp)
    ) {
        IconButton(
            onClick = {
                val next = !isAudioOnly
                onAudioOnlyChange(next)
                showToast(if (next) audioOnlyOnText else audioOnlyOffText)
            }
        ) {
            Icon(
                painter = iconPainter(if (isAudioOnly) IconKey.MOVIE_OFF else IconKey.MOVIE),
                contentDescription = labelText(LabelKey.CONTROL_AUDIO_ONLY)
            )
        }

        Surface(
            shape = SearchBarDefaults.inputFieldShape,
            color = SearchBarDefaults.colors().containerColor,
            modifier = Modifier.weight(1f)
        ) {
            SearchBarDefaults.InputField(
                state = textFieldState,
                onSearch = { focusManager.clearFocus() },
                expanded = true,
                onExpandedChange = {},
                placeholder = {
                    Text(
                        text = labelText(LabelKey.MEDIA_SEARCH),
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis
                    )
                },
                leadingIcon = { Icon(painter = iconPainter(IconKey.SEARCH), contentDescription = null) },
                trailingIcon = clearButton,
                modifier = Modifier
                    .fillMaxWidth()
                    .onFocusChanged { state ->
                        if (hasFocus != state.hasFocus) {
                            hasFocus = state.hasFocus
                            latestOnFocusChange(state.hasFocus)
                        }
                    }
            )
        }

        IconButton(onClick = onSortToggle) {
            Icon(
                painter = iconPainter(
                    if (isSortedAlphabetically) IconKey.SORT_BY_ALPHA else IconKey.HOURGLASS_ARROW_UP
                ),
                contentDescription = labelText(
                    if (isSortedAlphabetically) LabelKey.MEDIA_SORT_ALPHA else LabelKey.MEDIA_SORT_YEAR
                )
            )
        }
    }
}

/** Stable across reorders; the collection is part of it because document ids repeat between collections. */
private fun playlistKey(media: ModelData.Media): String =
    "${if (media is ModelData.Audio) "audio" else "video"}/${media.path.lowercase()}/${media.id}"

@Composable
private fun PlaylistCard(
    item: ModelData.Media,
    currentMedia: ModelData.Media?,
    isVideoPlaying: Boolean,
    isPreparingVideo: Boolean,
    onPlayMedia: (ModelData.Media) -> Unit,
    onOpenLink: (String) -> Unit
) {
    CardMedia(
        media = item,
        isPlaying = currentMedia == item && (if (item is ModelData.Video) isVideoPlaying else true),
        isPreparing = currentMedia == item && item is ModelData.Video && isPreparingVideo,
        onPlayClick = { onPlayMedia(item) },
        onOpenLink = onOpenLink
    )
}

@Composable
private fun SectionHeaderRow(
    title: String,
    icon: IconKey,
    count: Int,
    isExpanded: Boolean,
    onClick: () -> Unit
) {
    val scheme = MaterialTheme.colorScheme
    Row(
        modifier = Modifier
            .fillMaxWidth()
            .padding(horizontal = 12.dp, vertical = 4.dp)
            .clip(RoundedCornerShape(8.dp))
            .background(scheme.surfaceVariant)
            .clickable(onClick = onClick)
            .padding(horizontal = 16.dp, vertical = 12.dp),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.SpaceBetween
    ) {
        Row(
            verticalAlignment = Alignment.CenterVertically
        ) {
            Icon(
                painter = iconPainter(icon),
                contentDescription = title,
                tint = scheme.primary,
                modifier = Modifier.size(24.dp)
            )
            Spacer(modifier = Modifier.width(12.dp))
            Text(
                text = title,
                color = scheme.onSurface,
                style = MaterialTheme.typography.titleMedium
            )
            Spacer(modifier = Modifier.width(8.dp))
            Text(
                text = "($count)",
                color = scheme.outline,
                style = MaterialTheme.typography.bodyMedium
            )
        }
        Icon(
            painter = iconPainter(if (isExpanded) IconKey.COLLAPSE else IconKey.EXPAND),
            contentDescription = labelText(if (isExpanded) LabelKey.MEDIA_COLLAPSE else LabelKey.MEDIA_EXPAND),
            tint = scheme.onSurfaceVariant
        )
    }
}

@Preview
@Composable
private fun ScreenLibraryPreview() {
    TregzTheme {
        Surface {
            ScreenLibrary(
                currentMedia = null,
                isVideoPlaying = false,
                isPreparingVideo = false,
                onPlayMedia = {}
            )
        }
    }
}
