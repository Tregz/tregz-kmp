package com.miksing.app.ui

import android.net.Uri
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.animateColorAsState
import androidx.compose.animation.core.RepeatMode
import androidx.compose.animation.core.animateFloat
import androidx.compose.animation.core.infiniteRepeatable
import androidx.compose.animation.core.rememberInfiniteTransition
import androidx.compose.animation.core.tween
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.scale
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import androidx.compose.ui.semantics.LiveRegionMode
import androidx.compose.ui.semantics.liveRegion
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.miksing.app.MainViewModel
import com.miksing.app.PlaybackStem
import com.miksing.app.UiState
import com.miksing.app.ui.theme.*

@Composable
fun MainScreen(viewModel: MainViewModel) {
    val uiState by viewModel.uiState.collectAsStateWithLifecycle()
    val context = LocalContext.current
    val scrollState = rememberScrollState()

    // File picker launcher
    val filePickerLauncher = rememberLauncherForActivityResult(
        contract = ActivityResultContracts.GetContent()
    ) { uri: Uri? ->
        uri?.let { viewModel.selectCustomAudio(it) }
    }

    Box(
        modifier = Modifier
            .fillMaxSize()
            .background(
                Brush.verticalGradient(
                    colors = listOf(
                        DarkBackground,
                        Color(0xFF0F172A),
                        Color(0xFF020617)
                    )
                )
            )
    ) {
        Column(
            modifier = Modifier
                .fillMaxSize()
                .safeDrawingPadding()
                .verticalScroll(scrollState)
                .padding(20.dp),
            horizontalAlignment = Alignment.CenterHorizontally
        ) {
            // Screen Header
            HeaderSection()

            Spacer(modifier = Modifier.height(24.dp))

            val source: @Composable () -> Unit = {
                // Audio Source Selector Card
                SourceSelectorCard(
                    uiState = uiState,
                    onSelectDemo = { viewModel.selectDemo() },
                    onPickFile = { filePickerLauncher.launch("audio/*") }
                )

                Spacer(modifier = Modifier.height(20.dp))

                // Run Separation Trigger Section
                SeparationTriggerSection(
                    uiState = uiState,
                    onSeparate = { viewModel.runSourceSeparation() }
                )
            }
            val playback: @Composable () -> Unit = {
                // Playback Dashboard
                PlaybackDashboardSection(
                    uiState = uiState,
                    onPlayStem = { viewModel.playStem(it) },
                    onSeek = { viewModel.seekTo(it) }
                )
            }

            BoxWithConstraints(modifier = Modifier.widthIn(max = 1200.dp)) {
                if (maxWidth >= 840.dp) {
                    // Wide windows: inputs on the left, the playback dashboard beside them.
                    Row(horizontalArrangement = Arrangement.spacedBy(24.dp), verticalAlignment = Alignment.Top) {
                        Column(modifier = Modifier.weight(1f)) { source() }
                        Column(modifier = Modifier.weight(1.3f)) { playback() }
                    }
                } else {
                    Column {
                        source()
                        Spacer(modifier = Modifier.height(20.dp))
                        playback()
                    }
                }
            }

            Spacer(modifier = Modifier.height(30.dp))

            // Display Error Banner if any
            AnimatedVisibility(visible = uiState.error != null) {
                uiState.error?.let { err ->
                    ErrorBanner(err)
                }
            }
        }
    }
}

@Composable
private fun HeaderSection() {
    Column(
        horizontalAlignment = Alignment.CenterHorizontally,
        modifier = Modifier.fillMaxWidth()
    ) {
        Box(
            modifier = Modifier
                .clip(RoundedCornerShape(12.dp))
                .background(NeonIndigo.copy(alpha = 0.15f))
                .padding(horizontal = 14.dp, vertical = 6.dp)
        ) {
            Row(
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(6.dp)
            ) {
                Icon(
                    imageVector = Icons.Rounded.AutoAwesome,
                    contentDescription = "AI Powered",
                    tint = NeonCyan,
                    modifier = Modifier.size(16.dp)
                )
                Text(
                    text = "DSP STEM SEPARATION",
                    color = NeonCyan,
                    fontSize = 12.sp,
                    fontWeight = FontWeight.Bold,
                    letterSpacing = 1.5.sp
                )
            }
        }

        Spacer(modifier = Modifier.height(10.dp))

        Text(
            text = "Miksing Player",
            style = MaterialTheme.typography.headlineLarge.copy(
                fontWeight = FontWeight.ExtraBold,
                fontSize = 32.sp
            ),
            color = Color.White
        )
        Text(
            text = "Vocal and instrumental isolation offline",
            style = MaterialTheme.typography.bodyMedium,
            color = MutedSlate,
            textAlign = TextAlign.Center
        )
    }
}

@Composable
private fun SourceSelectorCard(
    uiState: UiState,
    onSelectDemo: () -> Unit,
    onPickFile: () -> Unit
) {
    // The source is locked while a file is being imported or separated.
    val isBusy = uiState.isSeparating || uiState.isImporting
    Card(
        modifier = Modifier
            .fillMaxWidth()
            .border(1.dp, Color(0xFF334155).copy(alpha = 0.5f), RoundedCornerShape(16.dp)),
        colors = CardDefaults.cardColors(containerColor = CardBackground.copy(alpha = 0.6f)),
        shape = RoundedCornerShape(16.dp)
    ) {
        Column(
            modifier = Modifier.padding(16.dp)
        ) {
            Text(
                text = "1. Choose Audio Source",
                style = MaterialTheme.typography.titleMedium.copy(fontWeight = FontWeight.Bold),
                color = Color.White
            )

            Spacer(modifier = Modifier.height(14.dp))

            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(10.dp)
            ) {
                // Demo selection button
                Box(
                    modifier = Modifier
                        .weight(1f)
                        .clip(RoundedCornerShape(12.dp))
                        .background(if (uiState.isDemoSelected) NeonIndigo.copy(alpha = 0.2f) else Color(0xFF1E293B))
                        .border(
                            1.dp,
                            if (uiState.isDemoSelected) NeonIndigo else Color.Transparent,
                            RoundedCornerShape(12.dp)
                        )
                        .clickable(enabled = !isBusy) { onSelectDemo() }
                        .padding(12.dp),
                    contentAlignment = Alignment.Center
                ) {
                    Column(horizontalAlignment = Alignment.CenterHorizontally) {
                        Icon(
                            imageVector = Icons.Rounded.MusicNote,
                            contentDescription = "Demo Audio",
                            tint = if (uiState.isDemoSelected) NeonIndigo else MutedSlate
                        )
                        Spacer(modifier = Modifier.height(4.dp))
                        Text(
                            text = "Synthetic Demo",
                            fontSize = 12.sp,
                            fontWeight = FontWeight.Bold,
                            color = if (uiState.isDemoSelected) Color.White else MutedSlate
                        )
                    }
                }

                // Custom file picker button
                Box(
                    modifier = Modifier
                        .weight(1f)
                        .clip(RoundedCornerShape(12.dp))
                        .background(if (!uiState.isDemoSelected) NeonIndigo.copy(alpha = 0.2f) else Color(0xFF1E293B))
                        .border(
                            1.dp,
                            if (!uiState.isDemoSelected) NeonIndigo else Color.Transparent,
                            RoundedCornerShape(12.dp)
                        )
                        .clickable(enabled = !isBusy) { onPickFile() }
                        .padding(12.dp),
                    contentAlignment = Alignment.Center
                ) {
                    Column(horizontalAlignment = Alignment.CenterHorizontally) {
                        Icon(
                            imageVector = Icons.Rounded.FolderOpen,
                            contentDescription = "Import File",
                            tint = if (!uiState.isDemoSelected) NeonIndigo else MutedSlate
                        )
                        Spacer(modifier = Modifier.height(4.dp))
                        Text(
                            text = "Import WAV File",
                            fontSize = 12.sp,
                            fontWeight = FontWeight.Bold,
                            color = if (!uiState.isDemoSelected) Color.White else MutedSlate
                        )
                    }
                }
            }

            Spacer(modifier = Modifier.height(16.dp))

            // File Details info block
            Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .clip(RoundedCornerShape(10.dp))
                    .background(Color(0xFF0F172A).copy(alpha = 0.7f))
                    .padding(12.dp)
            ) {
                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    Icon(
                        imageVector = Icons.Rounded.MusicNote,
                        contentDescription = "Active Track",
                        tint = NeonCyan,
                        modifier = Modifier.size(20.dp)
                    )
                    Column(modifier = Modifier.weight(1f)) {
                        Text(
                            text = "Active Track:",
                            fontSize = 12.sp,
                            color = MutedSlate,
                            fontWeight = FontWeight.SemiBold
                        )
                        Text(
                            text = uiState.inputFileName,
                            maxLines = 1,
                            overflow = TextOverflow.Ellipsis,
                            fontSize = 13.sp,
                            color = LightSlate,
                            fontWeight = FontWeight.Bold
                        )
                    }
                }
            }
        }
    }
}

@Composable
private fun SeparationTriggerSection(
    uiState: UiState,
    onSeparate: () -> Unit
) {
    if (uiState.isSeparating) {
        Card(
            modifier = Modifier.fillMaxWidth(),
            colors = CardDefaults.cardColors(containerColor = CardBackground),
            shape = RoundedCornerShape(16.dp)
        ) {
            Column(
                modifier = Modifier.padding(20.dp),
                horizontalAlignment = Alignment.CenterHorizontally
            ) {
                Text(
                    text = uiState.currentStepText,
                    fontWeight = FontWeight.Bold,
                    color = Color.White,
                    fontSize = 14.sp
                )
                Spacer(modifier = Modifier.height(12.dp))
                
                Box(contentAlignment = Alignment.Center, modifier = Modifier.size(100.dp)) {
                    CircularProgressIndicator(
                        progress = { uiState.separationProgress / 100f },
                        modifier = Modifier.fillMaxSize(),
                        color = NeonCyan,
                        strokeWidth = 6.dp,
                        trackColor = Color(0xFF1E293B)
                    )
                    Text(
                        text = "${uiState.separationProgress.toInt()}%",
                        color = NeonCyan,
                        fontWeight = FontWeight.ExtraBold,
                        fontSize = 18.sp
                    )
                }
                
                Spacer(modifier = Modifier.height(10.dp))
                LinearProgressIndicator(
                    progress = { uiState.separationProgress / 100f },
                    modifier = Modifier
                        .fillMaxWidth()
                        .height(6.dp)
                        .clip(CircleShape),
                    color = NeonIndigo,
                    trackColor = Color(0xFF1E293B)
                )
            }
        }
    } else {
        Button(
            onClick = onSeparate,
            enabled = !uiState.isImporting,
            modifier = Modifier
                .fillMaxWidth()
                .heightIn(min = 56.dp)
                .clip(RoundedCornerShape(16.dp)),
            colors = ButtonDefaults.buttonColors(
                containerColor = Color(0xFF4F46E5),
                contentColor = Color.White
            ),
            shape = RoundedCornerShape(16.dp)
        ) {
            Row(
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(8.dp)
            ) {
                Icon(
                    imageVector = Icons.Rounded.AutoAwesome,
                    contentDescription = "Separate"
                )
                Text(
                    text = if (uiState.isSeparated) "Reprocess Stem Separation" else "Generate Stems (Separate Vocal/Inst)",
                    fontWeight = FontWeight.Bold,
                    fontSize = 15.sp
                )
            }
        }
    }
}

@Composable
private fun PlaybackDashboardSection(
    uiState: UiState,
    onPlayStem: (PlaybackStem) -> Unit,
    onSeek: (Float) -> Unit
) {
    Card(
        modifier = Modifier
            .fillMaxWidth()
            .border(1.dp, Color(0xFF334155).copy(alpha = 0.5f), RoundedCornerShape(16.dp)),
        colors = CardDefaults.cardColors(containerColor = CardBackground.copy(alpha = 0.6f)),
        shape = RoundedCornerShape(16.dp)
    ) {
        Column(
            modifier = Modifier.padding(16.dp)
        ) {
            Text(
                text = "2. Playback Dashboard",
                style = MaterialTheme.typography.titleMedium.copy(fontWeight = FontWeight.Bold),
                color = Color.White
            )

            Spacer(modifier = Modifier.height(14.dp))

            // Original stem player row
            StemPlayRow(
                title = "Original Audio (Full Mix)",
                subtitle = "Combined vocal and instrumental track",
                stem = PlaybackStem.ORIGINAL,
                uiState = uiState,
                isEnabled = true,
                onPlay = { onPlayStem(PlaybackStem.ORIGINAL) }
            )

            Spacer(modifier = Modifier.height(10.dp))

            // Vocal (Acapella) stem player row
            StemPlayRow(
                title = "Vocals Only (Acapella)",
                subtitle = "Isolated center channel (L + R) / 2",
                stem = PlaybackStem.VOCALS,
                uiState = uiState,
                isEnabled = uiState.isSeparated,
                onPlay = { onPlayStem(PlaybackStem.VOCALS) }
            )

            Spacer(modifier = Modifier.height(10.dp))

            // Instrumental stem player row
            StemPlayRow(
                title = "Instrumental Only (Karaoke)",
                subtitle = "Phase cancelled backing track (L - R) / 2",
                stem = PlaybackStem.INSTRUMENTAL,
                uiState = uiState,
                isEnabled = uiState.isSeparated,
                onPlay = { onPlayStem(PlaybackStem.INSTRUMENTAL) }
            )

            // Seekbar scrubbing controls for currently active track
            AnimatedVisibility(visible = uiState.isPlaying || uiState.playbackPosition > 0f) {
                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(top = 16.dp)
                        .clip(RoundedCornerShape(12.dp))
                        .background(Color(0xFF0F172A))
                        .padding(14.dp)
                ) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        val activeStemLabel = when (uiState.currentStem) {
                            PlaybackStem.ORIGINAL -> "Original Mix"
                            PlaybackStem.VOCALS -> "Isolated Vocals"
                            PlaybackStem.INSTRUMENTAL -> "Isolated Instrumental"
                            else -> "Original Mix"
                        }
                        
                        Icon(
                            imageVector = Icons.Rounded.VolumeUp,
                            contentDescription = "Playing",
                            tint = NeonCyan,
                            modifier = Modifier.size(16.dp)
                        )
                        Spacer(modifier = Modifier.width(6.dp))
                        Text(
                            text = "Playing: $activeStemLabel",
                            fontSize = 12.sp,
                            fontWeight = FontWeight.Bold,
                            color = NeonCyan
                        )
                    }
                    
                    Spacer(modifier = Modifier.height(2.dp))

                    Slider(
                        value = uiState.playbackPosition,
                        onValueChange = onSeek,
                        colors = SliderDefaults.colors(
                            thumbColor = NeonCyan,
                            activeTrackColor = NeonCyan,
                            inactiveTrackColor = Color(0xFF334155)
                        ),
                        modifier = Modifier.fillMaxWidth()
                    )

                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween
                    ) {
                        Text(
                            text = uiState.playbackCurrentTimeText,
                            fontSize = 12.sp,
                            color = MutedSlate
                        )
                        Text(
                            text = uiState.playbackDurationText,
                            fontSize = 12.sp,
                            color = MutedSlate
                        )
                    }
                }
            }
        }
    }
}

@Composable
private fun StemPlayRow(
    title: String,
    subtitle: String,
    stem: PlaybackStem,
    uiState: UiState,
    isEnabled: Boolean,
    onPlay: () -> Unit
) {
    val isActive = uiState.currentStem == stem && (uiState.isPlaying || uiState.playbackPosition > 0)
    val isPlaying = isActive && uiState.isPlaying

    val containerColor by animateColorAsState(
        targetValue = if (isActive) NeonIndigo.copy(alpha = 0.12f) else Color(0xFF1E293B).copy(alpha = if (isEnabled) 0.6f else 0.25f),
        label = "BgColor"
    )

    val borderColor by animateColorAsState(
        targetValue = if (isActive) NeonIndigo else Color.Transparent,
        label = "BorderColor"
    )

    Row(
        modifier = Modifier
            .fillMaxWidth()
            .clip(RoundedCornerShape(12.dp))
            .background(containerColor)
            .border(1.dp, borderColor, RoundedCornerShape(12.dp))
            .clickable(enabled = isEnabled) { onPlay() }
            .padding(12.dp),
        verticalAlignment = Alignment.CenterVertically
    ) {
        // Stem status icon or lock
        Box(
            modifier = Modifier
                .size(36.dp)
                .clip(CircleShape)
                .background(
                    if (isEnabled) {
                        if (isActive) NeonIndigo.copy(alpha = 0.2f) else Color(0xFF0F172A)
                    } else {
                        Color(0xFF0F172A).copy(alpha = 0.4f)
                    }
                ),
            contentAlignment = Alignment.Center
        ) {
            Icon(
                imageVector = if (!isEnabled) {
                    Icons.Rounded.Lock
                } else if (isActive) {
                    Icons.Rounded.MusicNote
                } else {
                    Icons.Rounded.PlayArrow
                },
                contentDescription = "Status",
                tint = if (isEnabled) {
                    if (isActive) NeonCyan else LightSlate
                } else {
                    MutedSlate.copy(alpha = 0.5f)
                },
                modifier = Modifier.size(18.dp)
            )
        }

        Spacer(modifier = Modifier.width(12.dp))

        // Titles
        Column(
            modifier = Modifier.weight(1f)
        ) {
            Text(
                text = title,
                fontSize = 14.sp,
                fontWeight = FontWeight.Bold,
                color = if (isEnabled) Color.White else MutedSlate.copy(alpha = 0.6f)
            )
            Text(
                text = subtitle,
                fontSize = 12.sp,
                color = if (isEnabled) MutedSlate else MutedSlate.copy(alpha = 0.4f)
            )
        }

        Spacer(modifier = Modifier.width(8.dp))

        // Play/Pause Action Button
        if (isEnabled) {
            IconButton(
                onClick = onPlay,
                colors = IconButtonDefaults.iconButtonColors(
                    containerColor = if (isActive) NeonCyan else Color(0xFF0F172A),
                    contentColor = if (isActive) Color(0xFF0B0F19) else Color.White
                ),
                modifier = Modifier.size(40.dp)
            ) {
                Icon(
                    imageVector = if (isPlaying) Icons.Rounded.Pause else Icons.Rounded.PlayArrow,
                    contentDescription = if (isPlaying) "Pause" else "Play",
                    modifier = Modifier.size(20.dp)
                )
            }
        } else {
            Box(
                modifier = Modifier
                    .clip(RoundedCornerShape(8.dp))
                    .background(Color(0xFF0F172A).copy(alpha = 0.2f))
                    .padding(horizontal = 8.dp, vertical = 4.dp)
            ) {
                Text(
                    text = "Locked",
                    fontSize = 12.sp,
                    color = MutedSlate.copy(alpha = 0.5f),
                    fontWeight = FontWeight.Bold
                )
            }
        }
    }
}

@Composable
private fun ErrorBanner(error: String) {
    Card(
        modifier = Modifier
            .fillMaxWidth()
            .semantics { liveRegion = LiveRegionMode.Assertive }
            .border(1.dp, SoftRed.copy(alpha = 0.5f), RoundedCornerShape(12.dp)),
        colors = CardDefaults.cardColors(containerColor = SoftRed.copy(alpha = 0.15f)),
        shape = RoundedCornerShape(12.dp)
    ) {
        Row(
            modifier = Modifier.padding(14.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(10.dp)
        ) {
            Icon(
                imageVector = Icons.Rounded.Error,
                contentDescription = null,
                tint = SoftRed,
                modifier = Modifier.size(22.dp)
            )
            Text(
                text = error,
                color = LightSlate,
                fontSize = 13.sp,
                fontWeight = FontWeight.Medium
            )
        }
    }
}
