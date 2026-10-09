package com.tregz.tremenz.ui

import android.annotation.SuppressLint
import android.content.BroadcastReceiver
import android.content.ComponentName
import android.content.Context
import android.content.Intent
import android.content.IntentFilter
import android.content.ServiceConnection
import android.content.SharedPreferences
import android.graphics.Color
import android.media.MediaPlayer
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.os.IBinder
import android.util.Log
import androidx.activity.OnBackPressedCallback
import androidx.activity.SystemBarStyle
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.appcompat.app.AppCompatActivity
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.core.content.edit
import com.google.android.gms.cast.MediaInfo
import com.google.android.gms.cast.MediaLoadRequestData
import com.google.android.gms.cast.MediaMetadata
import com.google.android.gms.cast.framework.CastContext
import com.google.android.gms.cast.framework.CastSession
import com.google.android.gms.cast.framework.CastStateListener
import com.google.android.gms.cast.framework.media.RemoteMediaClient
import com.google.android.gms.common.images.WebImage
import com.google.android.gms.cast.framework.SessionManagerListener
import com.google.firebase.Firebase
import com.google.firebase.appcheck.FirebaseAppCheck
import com.google.firebase.appcheck.debug.DebugAppCheckProviderFactory
import com.google.firebase.auth.FirebaseAuth
import com.google.firebase.auth.auth
import com.tregz.tremenz.App
import com.tregz.tremenz.android.BuildConfig
import com.tregz.tremenz.io.audio.AudioHelper
import com.tregz.tremenz.io.cast.CastListener
import com.tregz.tremenz.io.cloud.CloudSource
import com.tregz.tremenz.io.model.ModelData
import com.tregz.tremenz.io.model.ModelRepository
import com.tregz.tremenz.io.model.loadMixes
import com.tregz.tremenz.io.model.loadSongs
import com.tregz.tremenz.io.notify.NotifyService
import com.tregz.tremenz.io.player.PlayerMedia
import com.tregz.tremenz.io.receiver.ReceiverMain
import com.tregz.tremenz.ui.theme.TregzTheme

class MainActivity : AppCompatActivity() {

    private var avCastContext: CastContext? = null
    private var avCastStateListener: CastStateListener? = null
    private val avRemoteMediaClient: RemoteMediaClient?
        get() = avCastContext?.sessionManager?.currentCastSession?.remoteMediaClient

    private var dbAuth: FirebaseAuth? = null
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
        // The active queue, not the whole catalogue: it is one channel's hour while the Channels
        // tab is driving playback, and every song otherwise.
        val songs = ModelRepository.ACTIVE_SONGS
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
        // The app is always dark, so keep light system bar icons whatever the device theme is.
        enableEdgeToEdge(
            statusBarStyle = SystemBarStyle.dark(Color.TRANSPARENT),
            navigationBarStyle = SystemBarStyle.dark(Color.TRANSPARENT)
        )
        super.onCreate(savedInstanceState)
        if (BuildConfig.DEBUG) {
            try {
                val firebaseAppCheck = FirebaseAppCheck.getInstance()
                firebaseAppCheck.installAppCheckProviderFactory(
                    DebugAppCheckProviderFactory.getInstance()
                )
            } catch (e: Exception) {
                Log.w("MainActivity", "FirebaseAppCheck initialization failed: ${e.message}")
            }
        }

        try {
            dbAuth = Firebase.auth
            dbAuth?.signInAnonymously()?.addOnCompleteListener(this) { task ->
                if (task.isSuccessful) {
                    onNotificationPermissionGranted()
                    CloudSource().sync()
                }
            }
        } catch (e: Exception) {
            Log.e("MainActivity", "FirebaseAuth initialization failed: ${e.message}")
        }

        try {
            avCastContext = CastContext.getSharedInstance(this)
            avCastStateListener = CastListener().also { listener ->
                avCastContext?.addCastStateListener(listener)
            }
        } catch (e: Exception) {
            Log.w("MainActivity", "CastContext unavailable: ${e.message}")
        }

        // Setup notification receivers
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            @SuppressLint("InlinedApi")
            registerReceiver(receiver, IntentFilter(ReceiverMain.ON_PLAY).apply {
                addAction(ReceiverMain.ON_EXIT)
            }, if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) RECEIVER_EXPORTED else 0)
        } else {
            @SuppressLint("UnspecifiedRegisterReceiverFlag")
            registerReceiver(receiver, IntentFilter(ReceiverMain.ON_PLAY).apply {
                addAction(ReceiverMain.ON_EXIT)
            })
        }

        isContinuousMixState.value = prefs.getBoolean("continuous_mix", true)
        ModelRepository.loadMixes(this)
        ModelRepository.loadSongs(this)

        setContent {
            TregzTheme {
                var hasAcceptedTerms by remember {
                    mutableStateOf(prefs.getBoolean("terms", false))
                }
                App(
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
                    hasAcceptedTerms = hasAcceptedTerms,
                    onAcceptTerms = {
                        hasAcceptedTerms = true
                        prefs.edit { putBoolean("terms", true) }
                    },
                    onStopPlayback = { stopPlayback() },
                    onOpenLink = { url -> openLink(url) },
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
        avCastStateListener?.let { avCastContext?.addCastStateListener(it) }
        avCastContext?.sessionManager?.addSessionManagerListener(listener, CastSession::class.java)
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
        avCastStateListener?.let { avCastContext?.removeCastStateListener(it) }
        try {
            avCastContext?.sessionManager?.removeSessionManagerListener(listener, CastSession::class.java)
        } catch (_: Exception) {
        }
        super.onDestroy()
    }

    private fun onChromecast(data: ModelData.Media, duration: Long, time: Long, auto: Boolean): Boolean {
        if (avCastContext == null) return false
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
        try {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                startForegroundService(intent)
            } else {
                startService(intent)
            }
            bindService(intent, connection, BIND_AUTO_CREATE)
        } catch (e: Exception) {
            Log.e("MainActivity", "Failed to start NotifyService: ${e.message}")
        }
    }

    private fun startVideoPlayback() {
        val uri = media?.mediaUrl?.let { Uri.parse(it) } ?: return
        isPreparingVideoState.value = true
        player.video.reset()
        player.video.setOnPreparedListener { mp ->
            isPreparingVideoState.value = false
            isVideoPlayingState.value = true
            fsNotification?.onPlayChanged(true)
            mp.start()
        }
        player.video.setOnCompletionListener {
            isVideoPlayingState.value = false
            fsNotification?.onPlayChanged(false)
        }
        player.video.setOnErrorListener { _, what, extra ->
            Log.e("MainActivity", "Player error: what=$what extra=$extra")
            isPreparingVideoState.value = false
            isVideoPlayingState.value = false
            false
        }
        player.video.setOnInfoListener { _, what, _ ->
            when (what) {
                MediaPlayer.MEDIA_INFO_BUFFERING_START -> {
                    isPreparingVideoState.value = true
                    true
                }
                MediaPlayer.MEDIA_INFO_BUFFERING_END -> {
                    isPreparingVideoState.value = false
                    true
                }
                else -> false
            }
        }
        player.video.setDataSource(this, uri)
        player.video.prepareAsync()
    }

    /**
     * Hands a `mailto:` or `https:` link from the shared shell to the system. No handler installed
     * is a normal device state, not a crash.
     */
    private fun openLink(url: String) {
        try {
            startActivity(Intent(Intent.ACTION_VIEW, Uri.parse(url)))
        } catch (e: Exception) {
            Log.w("MainActivity", "No activity can open $url", e)
        }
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
                if (!isSongPlayingState.value) {
                    isPreparingSongState.value = true
                }
                isSongPlayingState.value = true
                // A song the user picked is a fresh start, so the guard against advancing twice
                // off the same song must not carry over and swallow its first auto-advance.
                lastAutoAdvancedSongId = null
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
    private val listener = object : SessionManagerListener<CastSession> {

        override fun onSessionStarting(session: CastSession) {}

        override fun onSessionStarted(p0: CastSession, p1: String) {
            media?.let {
                if (player.isPlaying) {
                    player.pause()
                    isVideoPlayingState.value = false
                }
                val duration = player.video.duration.toLong()
                val time = player.video.currentPosition.toLong()
                onChromecast(it, duration, time, true)
            }
        }

        override fun onSessionStartFailed(session: CastSession, error: Int) {}

        override fun onSessionResuming(session: CastSession, sessionId: String) {}

        override fun onSessionResumed(p0: CastSession, p1: Boolean) {}

        override fun onSessionResumeFailed(session: CastSession, error: Int) {}

        override fun onSessionSuspended(session: CastSession, reason: Int) {}

        override fun onSessionEnding(p0: CastSession) {
            p0.remoteMediaClient?.approximateStreamPosition?.toInt()?.let {
                if (media is ModelData.Video && !player.isPlaying) {
                    startVideoPlayback()
                    player.video.seekTo(it)
                }
            }
        }

        override fun onSessionEnded(p0: CastSession, p1: Int) {}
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
        val player = PlayerMedia()
        var media: ModelData.Media? = null
    }
}
