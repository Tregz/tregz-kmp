package com.tregz.tremenz.ui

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
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.os.IBinder
import android.util.Log
import androidx.activity.OnBackPressedCallback
import androidx.activity.compose.setContent
import androidx.appcompat.app.AppCompatActivity
import androidx.compose.runtime.mutableStateOf
import com.google.android.gms.cast.MediaInfo
import com.google.android.gms.cast.MediaLoadRequestData
import com.google.android.gms.cast.MediaMetadata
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
import com.tregz.tremenz.io.audio.AudioHelper
import com.tregz.tremenz.io.build.BuildUtil
import com.tregz.tremenz.io.cast.CastListener
import com.tregz.tremenz.io.cast.CastManager
import com.tregz.tremenz.io.cast.CastView
import com.tregz.tremenz.io.cloud.FirebaseCloud
import com.tregz.tremenz.io.model.ModelData
import com.tregz.tremenz.io.model.ModelRepository
import com.tregz.tremenz.io.notify.NotifyService
import com.tregz.tremenz.io.player.PlayerVideo
import com.tregz.tremenz.io.receiver.ReceiverMain
import com.tregz.tremenz.ui.screen.ScreenApp
import com.tregz.tremenz.ui.theme.TregzTheme

class MainActivity : AppCompatActivity(), CastView {

    private lateinit var avCastContext: CastContext
    private var avCastStateListener: CastStateListener? = null
    private val avRemoteMediaClient: RemoteMediaClient?
        get() = avCastContext.sessionManager.currentCastSession?.remoteMediaClient

    private lateinit var dbAuth: FirebaseAuth
    private var fsNotification: NotifyService? = null

    // Compose state variables for media state synchronization
    private val currentMediaState = mutableStateOf<ModelData.Media?>(null)
    private val isVideoPlayingState = mutableStateOf(false)
    private val isPreparingVideoState = mutableStateOf(false)
    private val isSongPlayingState = mutableStateOf(false)
    private val isPreparingSongState = mutableStateOf(false)
    private val isContinuousMixState = mutableStateOf(true)
    private var lastAutoAdvancedSongId: String? = null

    private fun playNextSong(reason: String) {
        val currentSong = media as? ModelData.Song ?: return
        if (lastAutoAdvancedSongId == currentSong.id) {
            Log.d("TremenzPlayer", "playNextSong: already advanced for song ${currentSong.id} (reason: $reason), ignoring")
            return
        }
        lastAutoAdvancedSongId = currentSong.id
        val songs = ModelRepository.SONGS
        if (songs.isEmpty()) return
        val currentIndex = songs.indexOfFirst { it.id == currentSong.id }
        val nextIndex = if (currentIndex in 0 until songs.size - 1) currentIndex + 1 else 0
        val nextSong = songs[nextIndex]
        Log.d("TremenzPlayer", "playNextSong: advancing to next song (${nextIndex + 1}/${songs.size}): ${nextSong.id} - ${nextSong.name} (reason: $reason)")
        playMedia(nextSong)
    }

    private fun onSongEnding() {
        Log.d("TremenzPlayer", "MainActivity onSongEnding received, continuousMix=${isContinuousMixState.value}")
        runOnUiThread {
            if (isContinuousMixState.value) {
                playNextSong("ending")
            }
        }
    }

    private fun onSongAdDetected() {
        Log.d("TremenzPlayer", "MainActivity onSongAdDetected received, continuousMix=${isContinuousMixState.value}")
        runOnUiThread {
            if (isContinuousMixState.value) {
                playNextSong("ad_detected")
            }
        }
    }

    private fun onSongStateChange(state: Int) {
        Log.d("TremenzPlayer", "MainActivity onSongStateChange received: state=$state")
        runOnUiThread {
            when (state) {
                1 -> { // PLAYING
                    Log.d("TremenzPlayer", "MainActivity: state=1 (PLAYING) -> clearing preparing overlay, isPlaying=true")
                    isPreparingSongState.value = false
                    isSongPlayingState.value = true
                    fsNotification?.onPlayChanged(true)
                }
                2 -> { // PAUSED
                    Log.d("TremenzPlayer", "MainActivity: state=2 (PAUSED), isPreparing=${isPreparingSongState.value}")
                    if (!isPreparingSongState.value) {
                        isSongPlayingState.value = false
                        fsNotification?.onPlayChanged(false)
                    }
                }
                3 -> { // BUFFERING
                    Log.d("TremenzPlayer", "MainActivity: state=3 (BUFFERING) -> isPreparing=true")
                    isPreparingSongState.value = true
                }
                0 -> { // ENDED
                    Log.d("TremenzPlayer", "MainActivity: state=0 (ENDED) -> clearing preparing overlay, isPlaying=false")
                    isSongPlayingState.value = false
                    isPreparingSongState.value = false
                    fsNotification?.onPlayChanged(false)
                    if (isContinuousMixState.value) {
                        playNextSong("ended")
                    }
                }
                else -> {
                    Log.d("TremenzPlayer", "MainActivity: unhandled YouTube state: $state")
                }
            }
        }
    }

    private fun onSongError(error: Int) {
        Log.e("TremenzPlayer", "MainActivity onSongError: YouTube player error: $error")
        runOnUiThread {
            isPreparingSongState.value = false
            isSongPlayingState.value = false
            fsNotification?.onPlayChanged(false)
            if (isContinuousMixState.value) {
                playNextSong("error_$error")
            }
        }
    }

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
            registerReceiver(receiver, IntentFilter(ReceiverMain.ON_PLAY).apply {
                addAction(ReceiverMain.ON_EXIT)
            }, if (BuildUtil.getSdkVersion() >= Build.VERSION_CODES.TIRAMISU) RECEIVER_EXPORTED else 0)
        } else {
            @SuppressLint("UnspecifiedRegisterReceiverFlag")
            registerReceiver(receiver, IntentFilter(ReceiverMain.ON_PLAY).apply {
                addAction(ReceiverMain.ON_EXIT)
            })
        }

        dbAuth.signInAnonymously().addOnCompleteListener(this) { task ->
            if (task.isSuccessful) {
                onNotificationPermissionGranted()
                FirebaseCloud().sync(this)
            }
        }
        isContinuousMixState.value = prefs.getBoolean("continuous_mix", true)
        ModelRepository.loadSongs(this)

        setContent {
            TregzTheme {
                ScreenApp(
                    currentMedia = currentMediaState.value,
                    player = player,
                    isPreparingVideo = isPreparingVideoState.value,
                    isVideoPlaying = isVideoPlayingState.value,
                    onVideoPlayToggle = { isPlaying -> isVideoPlayingState.value = isPlaying },
                    isPreparingSong = isPreparingSongState.value,
                    isSongPlaying = isSongPlayingState.value,
                    onSongPlayToggle = { isPlaying -> isSongPlayingState.value = isPlaying },
                    onSongStateChange = { state -> onSongStateChange(state) },
                    onSongError = { error -> onSongError(error) },
                    onSongEnding = { onSongEnding() },
                    onSongAdDetected = { onSongAdDetected() },
                    isContinuousMix = isContinuousMixState.value,
                    onContinuousMixToggle = { enabled ->
                        isContinuousMixState.value = enabled
                        prefs.edit().putBoolean("continuous_mix", enabled).apply()
                    },
                    fsNotification = fsNotification,
                    prefs = prefs,
                    context = this,
                    onStopPlayback = { stopPlayback() },
                    onPlayMedia = { mediaItem -> playMedia(mediaItem) }
                )
            }
        }

        onBackPressedDispatcher.addCallback(this, object : OnBackPressedCallback(true) {
            override fun handleOnBackPressed() {
                finish()
            }
        })
    }

    override fun onStart() {
        super.onStart()
        avCastStateListener?.let { avCastContext.addCastStateListener(it) }
        avCastContext.sessionManager.addSessionManagerListener(listener, CastSession::class.java)
    }

    override fun onResume() {
        super.onResume()
        fsNotification?.onPlayChanged(player.isPlaying)
    }

    override fun onPause() {
        super.onPause()
        fsNotification?.onPlayChanged(player.isPlaying)
    }

    override fun onDestroy() {
        if (player.isPlaying) player.stop()
        try {
            unregisterReceiver(receiver)
        } catch (_: Exception) {
        }
        try {
            unbindService(connection)
        } catch (_: Exception) {
        }
        avCastStateListener?.let { avCastContext.removeCastStateListener(it) }
        super.onDestroy()
    }

    override fun onChromecast(data: ModelData.Media, duration: Long, time: Long, auto: Boolean): Boolean {
        if (data is ModelData.Video) {
            avRemoteMediaClient?.load(
                MediaLoadRequestData.Builder().apply {
                    setMediaInfo(MediaInfo.Builder(data.mediaUrl.toString()).apply {
                        setContentType("videos/${data.genre}")
                        setMetadata(MediaMetadata(MediaMetadata.MEDIA_TYPE_MOVIE).apply {
                            putString(MediaMetadata.KEY_TITLE, data.toString())
                            putString(MediaMetadata.KEY_SUBTITLE, data.year.toString())
                            data.posterUrl?.let {
                                addImage(WebImage(Uri.parse(it)))
                                addImage(WebImage(Uri.parse(it)))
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
        val intent = Intent(this, NotifyService::class.java)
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
        val uri = media?.mediaUrl?.let { Uri.parse(it) } ?: return
        isPreparingVideoState.value = true
        player.reset()
        player.setOnPreparedListener { mp ->
            isPreparingVideoState.value = false
            isVideoPlayingState.value = true
            fsNotification?.onPlayChanged(true)
            mp.start()
        }
        player.setOnCompletionListener {
            isVideoPlayingState.value = false
            fsNotification?.onPlayChanged(false)
        }
        player.setOnErrorListener { _, what, extra ->
            Log.e("MainActivity", "Player error: what=$what extra=$extra")
            isPreparingVideoState.value = false
            isVideoPlayingState.value = false
            false
        }
        player.setDataSource(this, uri)
        player.prepareAsync()
    }

    private fun stopPlayback() {
        if (player.isPlaying) {
            player.stop()
            isVideoPlayingState.value = false
            fsNotification?.onPlayChanged(false)
        }
        AudioHelper.stop(this)
        isSongPlayingState.value = false
        isPreparingSongState.value = false
        lastAutoAdvancedSongId = null
        media = null
        currentMediaState.value = null
    }

    private fun playMedia(item: ModelData.Media) {
        Log.d("TremenzPlayer", "playMedia called: item=$item, type=${item::class.simpleName}, currentMedia=$media")
        if (media == item) {
            when (item) {
                is ModelData.Video -> {
                    if (player.isPlaying) {
                        player.pause()
                        isVideoPlayingState.value = false
                        fsNotification?.onPlayChanged(false)
                    } else {
                        player.start()
                        isVideoPlayingState.value = true
                        fsNotification?.onPlayChanged(true)
                    }
                }
                is ModelData.Audio -> {
                    AudioHelper.toggle(this)
                }
                is ModelData.Song -> {
                    val nextPlaying = !isSongPlayingState.value
                    isSongPlayingState.value = nextPlaying
                    fsNotification?.onPlayChanged(nextPlaying)
                }
            }
            return
        }
        media = item
        currentMediaState.value = item

        when (item) {
            is ModelData.Audio -> {
                // Audio output playback
                if (player.isPlaying) {
                    player.stop()
                }
                isVideoPlayingState.value = false
                isSongPlayingState.value = false
                isPreparingSongState.value = false
                AudioHelper.request = null
                fsNotification?.onPlayChanged(true)
            }
            is ModelData.Song -> {
                if (player.isPlaying) {
                    player.stop()
                }
                isVideoPlayingState.value = false
                AudioHelper.stop(this)
                isPreparingSongState.value = true
                isSongPlayingState.value = true
                fsNotification?.onPlayChanged(true)
            }
            is ModelData.Video -> {
                AudioHelper.stop(this)
                isSongPlayingState.value = false
                isPreparingSongState.value = false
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
                if (media is ModelData.Video && !player.isPlaying) {
                    startVideoPlayback()
                    player.seekTo(it)
                }
            }
        }
    }

    private val connection = object : ServiceConnection {
        override fun onServiceConnected(className: ComponentName, service: IBinder) {
            val binder = service as NotifyService.MainBinder
            this@MainActivity.fsNotification = binder.service
        }

        override fun onServiceDisconnected(className: ComponentName) {
            this@MainActivity.fsNotification = null
        }
    }

    private val receiver = object : BroadcastReceiver() {
        override fun onReceive(p0: Context?, p1: Intent?) {
            when (p1?.action) {
                ReceiverMain.ON_EXIT -> fsNotification?.onExitPressed()
                ReceiverMain.ON_PLAY -> {
                    val isPlaying = player.isPlaying || !AudioHelper.isPaused
                    if (media is ModelData.Audio) {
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

    companion object {
        val player = PlayerVideo()
        var media: ModelData.Media? = null
    }
}
