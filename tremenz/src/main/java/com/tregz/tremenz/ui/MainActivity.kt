package com.tregz.tremenz.ui

import android.Manifest
import android.annotation.SuppressLint
import android.app.AlarmManager
import android.app.PendingIntent
import android.content.BroadcastReceiver
import android.content.ComponentName
import android.content.Context
import android.content.Intent
import android.content.IntentFilter
import android.content.ServiceConnection
import android.content.SharedPreferences
import android.content.res.Configuration
import android.media.MediaPlayer
import android.os.Build
import android.os.Bundle
import android.os.IBinder
import android.util.Log
import android.view.SurfaceHolder
import android.view.SurfaceView
import android.webkit.WebView
import android.widget.MediaController
import androidx.activity.ComponentActivity
import androidx.activity.OnBackPressedCallback
import androidx.activity.compose.setContent
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.aspectRatio
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Info
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.CircularProgressIndicator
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
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalConfiguration
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.compose.ui.viewinterop.AndroidView
import androidx.compose.runtime.livedata.observeAsState
import androidx.core.content.edit
import androidx.lifecycle.Observer
import androidx.mediarouter.app.MediaRouteButton
import coil3.compose.AsyncImage
import com.google.android.gms.cast.MediaInfo
import com.google.android.gms.cast.MediaLoadRequestData
import com.google.android.gms.cast.MediaMetadata
import com.google.android.gms.cast.framework.CastButtonFactory
import com.google.android.gms.cast.framework.CastContext
import com.google.android.gms.cast.framework.CastSession
import com.google.android.gms.cast.framework.CastStateListener
import com.google.android.gms.cast.framework.media.RemoteMediaClient
import com.google.android.gms.common.images.WebImage
import com.google.firebase.BuildConfig
import com.google.firebase.Firebase
import com.google.firebase.appcheck.FirebaseAppCheck
import com.google.firebase.appcheck.debug.DebugAppCheckProviderFactory
import com.google.firebase.auth.FirebaseAuth
import com.google.firebase.auth.auth
import com.tregz.tremenz.R
import com.tregz.tremenz.io.cast.CastListener
import com.tregz.tremenz.io.cast.CastManager
import com.tregz.tremenz.io.cast.CastView
import com.tregz.tremenz.er.DataArrays
import com.tregz.tremenz.io.firebase.DataCloud
import com.tregz.tremenz.er.DataModels
import com.tregz.tremenz.io.extensions.output
import com.tregz.tremenz.io.extensions.outputs
import com.tregz.tremenz.ui.extensions.play
import com.tregz.tremenz.io.extensions.typeName
import com.tregz.tremenz.io.helpers.AudioHelper
import com.tregz.tremenz.io.receivers.MainReceiver
import com.tregz.tremenz.io.services.notification.NotificationService
import com.tregz.tremenz.ui.theme.TregzTheme
import com.tregz.tremenz.io.utils.BuildUtil

class MainActivity : ComponentActivity(), CastView {

    private lateinit var avCastContext: CastContext
    private var avCastStateListener: CastStateListener? = null
    private val avRemoteMediaClient: RemoteMediaClient?
        get() = avCastContext.sessionManager.currentCastSession?.remoteMediaClient

    private lateinit var dbAuth: FirebaseAuth
    private var fsNotification: NotificationService? = null

    // Compose state variables for media state synchronization
    private val currentMediaState = mutableStateOf<DataModels.Media?>(null)
    private val isVideoPlayingState = mutableStateOf(false)
    private val isPreparingVideoState = mutableStateOf(false)
    private val itemsState = mutableStateOf<List<DataModels>>(emptyList())

    private val prefs: SharedPreferences
        get() = getSharedPreferences("com.tregz.tremenz_prefs", MODE_PRIVATE)

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        if (BuildConfig.DEBUG) {
            val firebaseAppCheck = FirebaseAppCheck.getInstance()
            firebaseAppCheck.installAppCheckProviderFactory(
                DebugAppCheckProviderFactory.getInstance()
            )
        }

        dbAuth = Firebase.auth
        avCastContext = CastContext.getSharedInstance(this)
        avCastStateListener = CastListener().also { avCastContext.addCastStateListener(it) }

        // Setup notification receivers
        if (BuildUtil.getSdkVersion() >= Build.VERSION_CODES.O) {
            @SuppressLint("InlinedApi")
            registerReceiver(receiver, IntentFilter(MainReceiver.ON_PLAY).apply {
                addAction(MainReceiver.ON_EXIT)
            }, if (BuildUtil.getSdkVersion() >= Build.VERSION_CODES.TIRAMISU) RECEIVER_EXPORTED else 0)
        } else {
            @SuppressLint("UnspecifiedRegisterReceiverFlag")
            registerReceiver(receiver, IntentFilter(MainReceiver.ON_PLAY).apply {
                addAction(MainReceiver.ON_EXIT)
            })
        }

        if (BuildUtil.getSdkVersion() >= Build.VERSION_CODES.TIRAMISU) {
            val permissions = arrayOf(Manifest.permission.POST_NOTIFICATIONS)
            requestPermissions(permissions, 1001)
        } else {
            onNotificationPermissionGranted()
        }

        // Configure MediaPlayer completion and prepared listeners
        player.setOnPreparedListener {
            isPreparingVideoState.value = false
            player.start()
            isVideoPlayingState.value = true
            fsNotification?.onPlayChanged(true)
        }
        player.setOnCompletionListener {
            isVideoPlayingState.value = false
            fsNotification?.onPlayChanged(false)
        }

        setContent {
            TregzTheme {
                TregzAppScreen()
            }
        }

        // Back press handling
        onBackPressedDispatcher.addCallback(this, object : OnBackPressedCallback(true) {
            override fun handleOnBackPressed() {
                // Clear media and return to default
                stopPlayback()
            }
        })
    }

    override fun onStart() {
        super.onStart()
        Log.d(DataCloud.TAG, "Should sign in anonymously")
        if (dbAuth.currentUser?.isAnonymous == true) {
            DataCloud().sync(this)
        } else {
            dbAuth.signInAnonymously().addOnCompleteListener {
                DataCloud().sync(this)
            }.addOnFailureListener {
                Log.e(DataCloud.TAG, "Error signing in anonymously", it)
            }
        }
    }

    override fun onResume() {
        super.onResume()
        avCastContext.sessionManager.addSessionManagerListener(listener, CastSession::class.java)
    }

    override fun onPause() {
        super.onPause()
        avCastContext.sessionManager.removeSessionManagerListener(listener, CastSession::class.java)
    }

    override fun onDestroy() {
        fsNotification?.onExitPressed()
        try {
            unbindService(connection)
            unregisterReceiver(receiver)
        } catch (ex: Exception) {
            Log.e("MainActivity", "Error unbinding or unregistering", ex)
        }
        avCastStateListener?.let { avCastContext.removeCastStateListener(it) }
        super.onDestroy()
    }

    override fun onChromecast(data: DataModels.Media, duration: Long, time: Long, auto: Boolean): Boolean {
        if (data is DataModels.Video) {
            avRemoteMediaClient?.load(
                MediaLoadRequestData.Builder().apply {
                    setMediaInfo(MediaInfo.Builder(data.uri.toString()).apply {
                        setContentType("videos/${data.genre}")
                        setMetadata(MediaMetadata(MediaMetadata.MEDIA_TYPE_MOVIE).apply {
                            putString(MediaMetadata.KEY_TITLE, data.toString())
                            putString(MediaMetadata.KEY_SUBTITLE, data.year.toString())
                            data.poster?.let {
                                addImage(WebImage(it))
                                addImage(WebImage(it))
                            }
                        })
                        setStreamDuration(duration)
                        setStreamType(MediaInfo.STREAM_TYPE_BUFFERED)
                    }.build())
                    setCurrentTime(time)
                    setAutoplay(auto)
                    build()
                }.build()
            ) ?: return false
            return true
        }
        return false
    }

    private fun onNotificationPermissionGranted() {
        val intent = Intent(this, NotificationService::class.java)
        if (BuildUtil.getSdkVersion() >= Build.VERSION_CODES.S) {
            (getSystemService(ALARM_SERVICE) as? AlarmManager)?.setAndAllowWhileIdle(
                AlarmManager.RTC_WAKEUP,
                System.currentTimeMillis() + 1000,
                PendingIntent.getForegroundService(
                    this,
                    111,
                    intent,
                    PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
                )
            )
        } else if (BuildUtil.getSdkVersion() >= Build.VERSION_CODES.O) {
            startForegroundService(intent)
        } else {
            startService(intent)
        }
        bindService(intent, connection, BIND_AUTO_CREATE)
    }

    private fun startVideoPlayback() {
        val uri = media?.uri ?: return
        isPreparingVideoState.value = true
        player.reset()
        player.setDataSource(this, uri)
        player.prepareAsync()
    }

    private fun stopPlayback() {
        if (player.isPlaying) {
            player.stop()
        }
        isVideoPlayingState.value = false
        currentMediaState.value = null
        media = null
        fsNotification?.onPlayChanged(false)
    }

    // Compose UI entry point
    @OptIn(ExperimentalMaterial3Api::class)
    @Composable
    fun TregzAppScreen() {
        val configuration = LocalConfiguration.current
        val isLandscape = configuration.orientation == Configuration.ORIENTATION_LANDSCAPE

        val itemsList by DataArrays.LIVE.observeAsState(initial = emptyList())

        var showTermsDialog by remember { mutableStateOf(!prefs.getBoolean("terms", false)) }
        var showOutputDialog by remember { mutableStateOf(false) }
        var showTrackDetailsSheet by remember { mutableStateOf<DataModels.Media?>(null) }

        var selectedTab by remember { mutableStateOf(0) } // 0 for Audio, 1 for Video

        // Section filter selections
        var isAperoFiltered by remember { mutableStateOf(false) }
        var isBistroFiltered by remember { mutableStateOf(false) }
        var isClubFiltered by remember { mutableStateOf(false) }

        // Setup filter selection changes on sections
        DataArrays.APERO.isSelected = isAperoFiltered
        DataArrays.BISTRO.isSelected = isBistroFiltered
        DataArrays.CLUB.isSelected = isClubFiltered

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
                    LazyColumn(modifier = Modifier.Companion.fillMaxWidth()) {
                        items(outputs) { device ->
                            Text(
                                text = "${device.productName} - ${device.typeName}",
                                modifier = Modifier.Companion
                                    .fillMaxWidth()
                                    .clickable {
                                        AudioHelper.getAudioManager(this@MainActivity)?.output = device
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
                    modifier = Modifier.Companion
                        .fillMaxWidth()
                        .padding(16.dp)
                ) {
                    Text(
                        text = selectedMedia.toString(),
                        fontSize = 20.sp,
                        fontWeight = FontWeight.Bold,
                        modifier = Modifier.Companion.padding(bottom = 8.dp)
                    )
                    Text(
                        text = "Release Year: ${selectedMedia.year}",
                        fontSize = 14.sp,
                        color = Color.Gray,
                        modifier = Modifier.Companion.padding(bottom = 16.dp)
                    )
                    HorizontalDivider()
                    LazyColumn(
                        modifier = Modifier.Companion
                            .fillMaxWidth()
                            .heightIn(max = 400.dp)
                    ) {
                        items(selectedMedia.list) { track ->
                            Column(
                                modifier = Modifier.Companion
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
                modifier = Modifier.Companion
                    .fillMaxSize()
                    .background(Color.Black)
            ) {
                PlayerContainer(modifier = Modifier.Companion.fillMaxSize())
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
                                modifier = Modifier.Companion
                                    .padding(horizontal = 8.dp)
                                    .size(24.dp)
                            )

                            // Audio Output Selection Menu
                            if (currentMediaState.value is DataModels.Audio) {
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
                    modifier = Modifier.Companion
                        .fillMaxSize()
                        .padding(innerPadding)
                        .background(Color(0xFF0B080A))
                ) {
                    // 16:9 Video/Audio Player container
                    PlayerContainer(
                        modifier = Modifier.Companion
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
                            text = { Text("Audio", fontSize = 16.sp, fontWeight = FontWeight.Bold) },
                            icon = { Icon(painterResource(R.drawable.ic_library_music), contentDescription = "Audio") }
                        )
                        Tab(
                            selected = selectedTab == 1,
                            onClick = { selectedTab = 1 },
                            text = { Text("Video", fontSize = 16.sp, fontWeight = FontWeight.Bold) },
                            icon = { Icon(painterResource(R.drawable.ic_library_video), contentDescription = "Video") }
                        )
                    }

                    // Section filter chips
                    Row(
                        modifier = Modifier.Companion
                            .fillMaxWidth()
                            .padding(8.dp),
                        horizontalArrangement = Arrangement.SpaceEvenly
                    ) {
                        FilterChip(
                            selected = !isAperoFiltered,
                            onClick = { isAperoFiltered = !isAperoFiltered },
                            label = { Text("Apero") },
                            leadingIcon = { Icon(painterResource(R.drawable.ic_wine), contentDescription = "Apero") }
                        )
                        FilterChip(
                            selected = !isBistroFiltered,
                            onClick = { isBistroFiltered = !isBistroFiltered },
                            label = { Text("Bistro") },
                            leadingIcon = { Icon(painterResource(R.drawable.ic_beer), contentDescription = "Bistro") }
                        )
                        FilterChip(
                            selected = !isClubFiltered,
                            onClick = { isClubFiltered = !isClubFiltered },
                            label = { Text("Club") },
                            leadingIcon = { Icon(painterResource(R.drawable.ic_cocktail), contentDescription = "Club") }
                        )
                    }

                    // Filtered list of media files
                    val filteredItems = remember(itemsList, selectedTab, isAperoFiltered, isBistroFiltered, isClubFiltered) {
                        var list = if (selectedTab == 0) {
                            itemsList.filter { it is DataModels.Audio }
                        } else {
                            itemsList.filter { it is DataModels.Video }
                        }

                        if (isAperoFiltered) {
                            list = list.filter { it.genre?.lowercase() != DataArrays.APERO.genre.lowercase() }
                        }
                        if (isBistroFiltered) {
                            list = list.filter { it.genre?.lowercase() != DataArrays.BISTRO.genre.lowercase() }
                        }
                        if (isClubFiltered) {
                            list = list.filter { it.genre?.lowercase() != DataArrays.CLUB.genre.lowercase() }
                        }

                        list.sortedWith(
                            compareBy(
                                { it.genre?.lowercase() },
                                { it !is DataModels.Section },
                                { it.name }
                            )
                        )
                    }

                    Log.d("MainActivity", "Filtered items: ${filteredItems.size}")

                    LazyColumn(
                        modifier = Modifier.Companion
                            .fillMaxWidth()
                            .weight(1f)
                    ) {
                        items(filteredItems) { item ->
                            if (item is DataModels.Media) {
                                MediaCardItem(
                                    media = item,
                                    isPlaying = currentMediaState.value == item,
                                    onPlayClick = {
                                        if (currentMediaState.value == item) {
                                            stopPlayback()
                                        } else {
                                            playMedia(item)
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

    @Composable
    fun PlayerContainer(modifier: Modifier = Modifier.Companion) {
        val mediaItem = currentMediaState.value

        Box(
            modifier = modifier
                .background(Color.Black)
        ) {
            if (mediaItem is DataModels.Video) {
                AndroidView(
                    factory = { ctx ->
                        SurfaceView(ctx).apply {
                            holder.addCallback(player)
                        }
                    },
                    modifier = Modifier.Companion.fillMaxSize()
                )

                if (isPreparingVideoState.value) {
                    CircularProgressIndicator(
                        color = Color.Red,
                        modifier = Modifier.Companion.align(Alignment.Center)
                    )
                }

                // Custom video controls overlay
                Box(
                    modifier = Modifier.Companion
                        .fillMaxSize()
                        .padding(16.dp)
                ) {
                    Text(
                        text = mediaItem.toString(),
                        color = Color.White,
                        fontSize = 18.sp,
                        fontWeight = FontWeight.Bold,
                        modifier = Modifier.Companion
                            .align(Alignment.TopStart)
                            .background(Color.Black.copy(alpha = 0.6f))
                            .padding(4.dp)
                    )

                    IconButton(
                        onClick = {
                            if (player.isPlaying) {
                                player.pause()
                                isVideoPlayingState.value = false
                                fsNotification?.onPlayChanged(false)
                            } else {
                                player.start()
                                isVideoPlayingState.value = true
                                fsNotification?.onPlayChanged(true)
                            }
                        },
                        modifier = Modifier.Companion
                            .size(56.dp)
                            .align(Alignment.Center)
                            .background(Color.Black.copy(alpha = 0.5f), RoundedCornerShape(28.dp))
                    ) {
                        Icon(
                            painter = painterResource(
                                if (isVideoPlayingState.value) R.drawable.ic_pause
                                else R.drawable.ic_play
                            ),
                            contentDescription = "Play/Pause",
                            tint = Color.White,
                            modifier = Modifier.Companion.size(36.dp)
                        )
                    }
                }
            } else if (mediaItem is DataModels.Audio) {
                // Audio WebView rendering Mixcloud iframe widget
                AndroidView(
                    factory = { ctx ->
                        WebView(ctx).apply {
                            play(mediaItem.sono)
                        }
                    },
                    modifier = Modifier.Companion.fillMaxSize()
                )
            } else {
                // Idle display
                Box(modifier = Modifier.Companion.fillMaxSize()) {
                    // TODO download
//                    Image(
//                        painter = painterResource(R.drawable.ic_launcher_background),
//                        contentDescription = "Default cover",
//                        modifier = Modifier.fillMaxSize(),
//                        contentScale = ContentScale.Crop
//                    )
                    Box(
                        modifier = Modifier.Companion
                            .fillMaxSize()
                            .background(Color.Black.copy(alpha = 0.5f))
                    )
                    Text(
                        text = "Awaiting Playback...",
                        color = Color.White,
                        fontSize = 20.sp,
                        fontWeight = FontWeight.Bold,
                        modifier = Modifier.Companion.align(Alignment.Center)
                    )
                }
            }
        }
    }

    @Composable
    fun MediaCardItem(
        media: DataModels.Media,
        isPlaying: Boolean,
        onPlayClick: () -> Unit,
        onInfoClick: () -> Unit
    ) {
        Card(
            modifier = Modifier.Companion
                .fillMaxWidth()
                .padding(horizontal = 12.dp, vertical = 6.dp),
            colors = CardDefaults.cardColors(
                containerColor = Color(0xFF191418)
            ),
            shape = RoundedCornerShape(8.dp)
        ) {
            Row(
                modifier = Modifier.Companion
                    .fillMaxWidth()
                    .padding(8.dp),
                verticalAlignment = Alignment.CenterVertically
            ) {
                // Cover Image
                AsyncImage(
                    model = media.poster ?: R.drawable.ic_launcher_background,
                    contentDescription = "Cover Image",
                    modifier = Modifier.Companion
                        .size(64.dp)
                        .clip(RoundedCornerShape(4.dp))
                        .background(Color.DarkGray),
                    contentScale = ContentScale.Crop
                )

                Spacer(modifier = Modifier.Companion.width(12.dp))

                // Titles & Metadata
                Column(
                    modifier = Modifier.Companion.weight(1f)
                ) {
                    Text(
                        text = media.toString(),
                        color = Color.White,
                        fontSize = 16.sp,
                        fontWeight = FontWeight.Bold
                    )
                    Text(
                        text = "Year: ${media.year} • Genre: ${media.genre}",
                        color = Color.LightGray,
                        fontSize = 12.sp
                    )
                }

                // Details Button
                IconButton(onClick = onInfoClick) {
                    Icon(
                        imageVector = Icons.Default.Info,
                        contentDescription = "Details",
                        tint = Color.LightGray
                    )
                }

                // Play Button
                IconButton(onClick = onPlayClick) {
                    Icon(
                        painter = painterResource(
                            if (isPlaying) R.drawable.ic_pause else R.drawable.ic_play
                        ),
                        contentDescription = "Play",
                        tint = Color(0xFFBF0D00),
                        modifier = Modifier.Companion.size(32.dp)
                    )
                }
            }
        }
    }

    private fun playMedia(item: DataModels.Media) {
        if (media == item) return
        media = item
        currentMediaState.value = item

        when (item) {
            is DataModels.Audio -> {
                // Audio output playback
                if (player.isPlaying) {
                    player.stop()
                }
                isVideoPlayingState.value = false
                AudioHelper.request = null
                fsNotification?.onPlayChanged(true)
            }
            is DataModels.Video -> {
                AudioHelper.stop(this)
                if (onChromecast(item, 360000, 0, true)) {
                    return
                }
                startVideoPlayback()
            }
        }
    }

    // Session status listener for Google Cast
    private val listener = object : CastManager() {

        override fun onSessionStarted(p0: CastSession, p1: String) {
            media?.let {
                if (player.isPlaying) {
                    player.pause()
                    isVideoPlayingState.value = false
                }
                val duration = player.duration.toLong()
                val time = player.currentPosition.toLong()
                onChromecast(it, duration, time, true)
            }
        }

        override fun onSessionResumed(p0: CastSession, p1: Boolean) {}

        override fun onSessionEnded(p0: CastSession, p1: Int) {}

        override fun onSessionEnding(p0: CastSession) {
            p0.remoteMediaClient?.approximateStreamPosition?.toInt()?.let {
                if (media is DataModels.Video && !player.isPlaying) {
                    startVideoPlayback()
                    player.seekTo(it)
                }
            }
        }
    }

    private val connection = object : ServiceConnection {
        override fun onServiceConnected(className: ComponentName, service: IBinder) {
            val binder = service as NotificationService.MainBinder
            this@MainActivity.fsNotification = binder.service
        }

        override fun onServiceDisconnected(className: ComponentName) {
            this@MainActivity.fsNotification = null
        }
    }

    private val receiver = object : BroadcastReceiver() {
        override fun onReceive(p0: Context?, p1: Intent?) {
            when (p1?.action) {
                MainReceiver.ON_EXIT -> fsNotification?.onExitPressed()
                MainReceiver.ON_PLAY -> {
                    val isPlaying = player.isPlaying || !AudioHelper.isPaused
                    if (media is DataModels.Audio) {
                        AudioHelper.toggle(this@MainActivity)
                    } else if (player.isPlaying) {
                        player.pause()
                        isVideoPlayingState.value = false
                    } else {
                        player.start()
                        isVideoPlayingState.value = true
                    }
                    fsNotification?.onPlayChanged(!isPlaying)
                }
            }
        }
    }

    class VideoPlayer : MediaPlayer(), MediaController.MediaPlayerControl, SurfaceHolder.Callback {
        override fun getBufferPercentage(): Int = 0
        override fun canPause(): Boolean = true
        override fun canSeekBackward(): Boolean = true
        override fun canSeekForward(): Boolean = true

        override fun surfaceCreated(p0: SurfaceHolder) {
            setDisplay(p0)
        }

        override fun surfaceChanged(p0: SurfaceHolder, p1: Int, p2: Int, p3: Int) {}

        override fun surfaceDestroyed(p0: SurfaceHolder) {
            setDisplay(null)
        }
    }

    companion object {
        val player = VideoPlayer()
        var media: DataModels.Media? = null
    }
}