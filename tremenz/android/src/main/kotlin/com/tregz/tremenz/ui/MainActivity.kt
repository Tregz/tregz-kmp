package com.tregz.tremenz.ui

import android.Manifest
import android.content.BroadcastReceiver
import android.content.ComponentName
import android.content.Context
import android.content.Intent
import android.content.IntentFilter
import android.content.ServiceConnection
import android.content.SharedPreferences
import android.content.pm.PackageManager
import android.graphics.Color
import android.media.AudioManager
import android.media.MediaPlayer
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.os.IBinder
import android.util.Log
import androidx.activity.SystemBarStyle
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.activity.result.contract.ActivityResultContracts
import androidx.appcompat.app.AppCompatActivity
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.core.content.ContextCompat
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
import com.google.firebase.auth.FirebaseAuth
import com.google.firebase.auth.auth
import com.tregz.tremenz.App
import com.tregz.tremenz.io.audio.AudioHelper
import com.tregz.tremenz.io.cast.CastListener
import com.tregz.tremenz.io.check.CheckInstaller
import com.tregz.tremenz.io.cloud.CloudSource
import com.tregz.tremenz.io.model.ModelData
import com.tregz.tremenz.io.model.ModelRepository
import com.tregz.tremenz.io.model.loadMixes
import com.tregz.tremenz.io.model.loadSongs
import com.tregz.tremenz.io.notify.NotifyService
import com.tregz.tremenz.io.player.PlayerMedia
import com.tregz.tremenz.io.receiver.ReceiverMain
import com.tregz.tremenz.ui.theme.TregzTheme
import androidx.core.net.toUri

class MainActivity : AppCompatActivity() {

    private var avCastContext: CastContext? = null
    private var avCastStateListener: CastStateListener? = null
    private val avRemoteMediaClient: RemoteMediaClient?
        get() = avCastContext?.sessionManager?.currentCastSession?.remoteMediaClient

    private var dbAuth: FirebaseAuth? = null
    private var isSigningIn = false
    private var fsNotification: NotifyService? = null

    // False after the notification's Exit button until the user plays something again.
    private var isServiceWanted = true

    // Compose state variables for media state synchronization
    private val currentMediaState = mutableStateOf<ModelData.Media?>(null)
    private val isVideoPlayingState = mutableStateOf(false)
    private val isPreparingVideoState = mutableStateOf(false)
    private val isSongPlayingState = mutableStateOf(false)
    private val isPreparingSongState = mutableStateOf(false)
    private val isContinuousMixState = mutableStateOf(true)

    // True from an automatic advance until the new song reports PLAYING. The ended, ending and
    // ad signals of one song can all fire, and only the first may move the queue.
    private var isAdvancePending = false

    // Songs that failed back to back without one playing in between; capped at one queue lap.
    private var consecutiveSongErrors = 0

    // Set when the video was paused by a transient focus loss, so gaining focus can resume it.
    private var isVideoPausedByFocus = false

    private val notificationPermission =
        registerForActivityResult(ActivityResultContracts.RequestPermission()) { granted ->
            if (granted) startNotifyService()
        }

    /** What the notification should show, derived from the media that is actually active. */
    private val isActivePlaying: Boolean
        get() = when (media) {
            is ModelData.Video -> player.isPlaying
            is ModelData.Song -> isSongPlayingState.value
            is ModelData.Audio -> !AudioHelper.isHeld
            else -> false
        }

    private fun syncNotification() {
        fsNotification?.onPlayChanged(isActivePlaying)
    }

    private fun playNextSong(reason: String, force: Boolean = false) {
        val currentSong = media as? ModelData.Song ?: return
        if (isAdvancePending && !force) {
            Log.d("TremenzPlayer", "playNextSong: advance already pending (reason: $reason), ignoring")
            return
        }
        // The active queue, not the whole catalogue: it is one channel's hour while the Channels
        // tab is driving playback, and every song otherwise.
        val songs = ModelRepository.ACTIVE_SONGS
        if (songs.isEmpty()) return
        val currentIndex = songs.indexOfFirst { it.id == currentSong.id }
        val nextIndex = if (currentIndex in 0 until songs.size - 1) currentIndex + 1 else 0
        val nextSong = songs[nextIndex]
        // A one-song queue has nowhere to go, and replaying it would read as a pause toggle.
        if (nextSong.id == currentSong.id) return
        Log.d("TremenzPlayer", "playNextSong: advancing to next song (${nextIndex + 1}/${songs.size}): ${nextSong.id} - ${nextSong.name} (reason: $reason)")
        isAdvancePending = true
        playMedia(nextSong, auto = true)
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
            // Stale events from a song the user already left must not drive the new one.
            if (media !is ModelData.Song) return@runOnUiThread
            when (state) {
                1 -> { // PLAYING
                    Log.d("TremenzPlayer", "MainActivity: state=1 (PLAYING) -> clearing preparing overlay, isPlaying=true")
                    isAdvancePending = false
                    consecutiveSongErrors = 0
                    isPreparingSongState.value = false
                    isSongPlayingState.value = true
                    syncNotification()
                }
                2 -> { // PAUSED
                    Log.d("TremenzPlayer", "MainActivity: state=2 (PAUSED), isPreparing=${isPreparingSongState.value}")
                    if (!isPreparingSongState.value) {
                        isSongPlayingState.value = false
                        syncNotification()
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
                    syncNotification()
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
            if (media !is ModelData.Song) return@runOnUiThread
            isPreparingSongState.value = false
            isSongPlayingState.value = false
            syncNotification()
            if (!isContinuousMixState.value) return@runOnUiThread
            // Offline or a dead catalogue would otherwise skip through the queue forever.
            consecutiveSongErrors += 1
            if (consecutiveSongErrors > ModelRepository.ACTIVE_SONGS.size) {
                Log.w("TremenzPlayer", "onSongError: a full queue lap failed, giving up")
                return@runOnUiThread
            }
            playNextSong("error_$error", force = true)
        }
    }

    private val prefs: SharedPreferences
        get() = getSharedPreferences("com.tregz.tremenz_prefs", MODE_PRIVATE)

    override fun onCreate(savedInstanceState: Bundle?) {
        // The toolbar is vivid red in day mode and crimson maroon at night, so status bar icons
        // stay light while the navigation bar follows the system day or night theme.
        enableEdgeToEdge(
            statusBarStyle = SystemBarStyle.dark(Color.TRANSPARENT),
            navigationBarStyle = SystemBarStyle.auto(Color.TRANSPARENT, Color.TRANSPARENT)
        )
        super.onCreate(savedInstanceState)
        // A fresh player per Activity; onDestroy released the previous one.
        player = PlayerMedia()
        CheckInstaller.install()

        signInAndSync()

        try {
            avCastContext = CastContext.getSharedInstance(this)
            avCastStateListener = CastListener()
        } catch (e: Exception) {
            Log.w("MainActivity", "CastContext unavailable: ${e.message}")
        }

        // Notification buttons and the headphones-unplugged signal. Not exported: only this app
        // (and the system, for the noisy broadcast) may reach it.
        ContextCompat.registerReceiver(
            this,
            receiver,
            IntentFilter(ReceiverMain.ON_PLAY).apply {
                addAction(ReceiverMain.ON_EXIT)
                addAction(AudioManager.ACTION_AUDIO_BECOMING_NOISY)
            },
            ContextCompat.RECEIVER_NOT_EXPORTED
        )

        // The service does not need the permission to run, only to show its notification.
        startNotifyService()
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU &&
            checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED
        ) {
            notificationPermission.launch(Manifest.permission.POST_NOTIFICATIONS)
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
                        prefs.edit { putBoolean("continuous_mix", enabled) }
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
        // No custom back callback: the system default finishes the Activity, and a callback added
        // here would outrank the shared UI's own BackHandlers.
    }

    private fun signInAndSync() {
        if (isSigningIn) return
        try {
            val auth = Firebase.auth.also { dbAuth = it }
            if (auth.currentUser != null) {
                CloudSource().sync()
                return
            }
            isSigningIn = true
            auth.signInAnonymously().addOnCompleteListener(this) { task ->
                isSigningIn = false
                if (task.isSuccessful) {
                    CloudSource().sync()
                } else {
                    // Retried from onResume; the bundled catalogue keeps working meanwhile.
                    Log.w("MainActivity", "Anonymous sign-in failed: ${task.exception?.message}")
                }
            }
        } catch (e: Exception) {
            isSigningIn = false
            Log.e("MainActivity", "FirebaseAuth initialization failed: ${e.message}")
        }
    }

    override fun onStart() {
        super.onStart()
        avCastStateListener?.let { avCastContext?.addCastStateListener(it) }
        avCastContext?.sessionManager?.addSessionManagerListener(listener, CastSession::class.java)
    }

    override fun onStop() {
        avCastStateListener?.let { avCastContext?.removeCastStateListener(it) }
        try {
            avCastContext?.sessionManager?.removeSessionManagerListener(listener, CastSession::class.java)
        } catch (e: Exception) {
            Log.w("MainActivity", "Cast session listener removal failed: ${e.message}")
        }
        super.onStop()
    }

    override fun onResume() {
        super.onResume()
        // A service start refused while backgrounded, or a failed sign-in, gets another chance now.
        if (isServiceWanted && fsNotification == null) startNotifyService()
        if (dbAuth?.currentUser == null) signInAndSync()
        syncNotification()
    }

    override fun onPause() {
        super.onPause()
        syncNotification()
    }

    override fun onDestroy() {
        // The Activity owns the UI state, so the static player state must not outlive it.
        haltVideo()
        player.video.release()
        AudioHelper.release(this)
        media = null
        try {
            unregisterReceiver(receiver)
        } catch (e: IllegalArgumentException) {
            Log.w("MainActivity", "Receiver was not registered: ${e.message}")
        }
        try {
            unbindService(connection)
        } catch (e: IllegalArgumentException) {
            Log.w("MainActivity", "Service was not bound: ${e.message}")
        }
        fsNotification = null
        // Back or swipe-away with nothing left to control: end the service and its notification.
        if (isFinishing) stopService(Intent(this, NotifyService::class.java))
        super.onDestroy()
    }

    private fun onChromecast(data: ModelData.Media, duration: Long, time: Long, auto: Boolean): Boolean {
        if (avCastContext == null) return false
        if (data is ModelData.Video) {
            // A mix with neither host nor type has no playable URL to hand the receiver.
            val castUrl = data.mediaUrl ?: return false
            avRemoteMediaClient?.load(
                MediaLoadRequestData.Builder().apply {
                    setMediaInfo(MediaInfo.Builder(castUrl).apply {
                        setContentType("video/mp4")
                        setMetadata(MediaMetadata(MediaMetadata.MEDIA_TYPE_MOVIE).apply {
                            putString(MediaMetadata.KEY_TITLE, data.toString())
                            putString(MediaMetadata.KEY_SUBTITLE, data.year.toString())
                            data.posterUrl?.let {
                                addImage(WebImage(it.toUri()))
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

    /** Starts and binds the service; idempotent, and independent of sign-in or notification consent. */
    private fun startNotifyService() {
        isServiceWanted = true
        val intent = Intent(this, NotifyService::class.java)
        try {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                startForegroundService(intent)
            } else {
                startService(intent)
            }
            if (fsNotification == null) bindService(intent, connection, BIND_AUTO_CREATE)
        } catch (e: Exception) {
            Log.e("MainActivity", "Failed to start NotifyService: ${e.message}")
        }
    }

    private fun startVideoPlayback(seekMs: Int = 0) {
        val uri = media?.mediaUrl?.let { Uri.parse(it) } ?: return
        val video = player.video
        isPreparingVideoState.value = true
        isVideoPlayingState.value = false
        isVideoPausedByFocus = false
        video.reset()
        video.setOnPreparedListener {
            // Only the video the user is on may start; a prepare for anything else is dropped.
            if (media !is ModelData.Video) return@setOnPreparedListener
            video.markPrepared()
            // Seeking is only legal now, which is why a Cast hand-back passes its position here.
            if (seekMs > 0) video.seek(seekMs)
            isPreparingVideoState.value = false
            isVideoPlayingState.value = true
            AudioHelper.acquirePlayback(this) { onVideoFocusChange(it) }
            video.start()
            syncNotification()
        }
        video.setOnCompletionListener {
            isVideoPlayingState.value = false
            AudioHelper.releasePlayback(this)
            syncNotification()
        }
        video.setOnErrorListener { _, what, extra ->
            Log.e("MainActivity", "Player error: what=$what extra=$extra")
            isPreparingVideoState.value = false
            isVideoPlayingState.value = false
            AudioHelper.releasePlayback(this)
            video.reset()
            syncNotification()
            true
        }
        video.setOnInfoListener { _, what, _ ->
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
        try {
            video.setDataSource(this, uri)
            video.prepareAsync()
        } catch (e: Exception) {
            Log.e("MainActivity", "Video source rejected: $uri", e)
            isPreparingVideoState.value = false
            video.reset()
        }
    }

    /** Back to Idle: also cancels a prepare in flight so a dropped video cannot start itself later. */
    private fun haltVideo() {
        val video = player.video
        video.setOnPreparedListener(null)
        video.reset()
        AudioHelper.releasePlayback(this)
        isPreparingVideoState.value = false
        isVideoPlayingState.value = false
        isVideoPausedByFocus = false
    }

    private fun pauseVideo() {
        if (!player.isPlaying) return
        player.pause()
        isVideoPlayingState.value = false
        syncNotification()
    }

    private fun resumeVideo() {
        if (!player.video.isPrepared) return
        AudioHelper.acquirePlayback(this) { onVideoFocusChange(it) }
        player.start()
        isVideoPlayingState.value = player.isPlaying
        syncNotification()
    }

    private fun toggleVideo() {
        // While casting, the receiver owns playback; the local player stays idle.
        avRemoteMediaClient?.let {
            it.togglePlayback()
            return
        }
        when {
            // A tap while the player is still preparing would start it in an illegal state.
            isPreparingVideoState.value -> Unit
            !player.video.isPrepared -> startVideoPlayback()
            player.isPlaying -> pauseVideo()
            else -> resumeVideo()
        }
    }

    private fun onVideoFocusChange(change: Int) {
        when (change) {
            AudioManager.AUDIOFOCUS_LOSS -> {
                isVideoPausedByFocus = false
                pauseVideo()
            }
            AudioManager.AUDIOFOCUS_LOSS_TRANSIENT -> {
                if (player.isPlaying) isVideoPausedByFocus = true
                pauseVideo()
            }
            AudioManager.AUDIOFOCUS_LOSS_TRANSIENT_CAN_DUCK -> setVideoVolume(DUCKED_VOLUME)
            AudioManager.AUDIOFOCUS_GAIN -> {
                setVideoVolume(1f)
                if (isVideoPausedByFocus) {
                    isVideoPausedByFocus = false
                    resumeVideo()
                }
            }
        }
    }

    private fun setVideoVolume(volume: Float) {
        try {
            player.video.setVolume(volume, volume)
        } catch (e: IllegalStateException) {
            Log.w("MainActivity", "setVolume failed: ${e.message}")
        }
    }

    /** Headphones or a Bluetooth sink went away: never blast the speaker. */
    private fun pauseForNoisyOutput() {
        when (media) {
            is ModelData.Video -> pauseVideo()
            is ModelData.Song -> {
                if (isSongPlayingState.value) {
                    isSongPlayingState.value = false
                    syncNotification()
                }
            }
            is ModelData.Audio -> {
                if (!AudioHelper.isHeld) {
                    AudioHelper.toggle(this)
                    syncNotification()
                }
            }
            null -> Unit
        }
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
        haltVideo()
        AudioHelper.release(this)
        isSongPlayingState.value = false
        isPreparingSongState.value = false
        isAdvancePending = false
        consecutiveSongErrors = 0
        media = null
        currentMediaState.value = null
        syncNotification()
    }

    private fun playMedia(item: ModelData.Media, auto: Boolean = false) {
        Log.d("TremenzPlayer", "playMedia called: item=$item, type=${item::class.simpleName}, currentMedia=$media")
        // Playing again after Exit brings the notification back.
        if (fsNotification?.isForeground != true) startNotifyService()
        if (media == item) {
            when (item) {
                is ModelData.Video -> toggleVideo()
                is ModelData.Audio -> {
                    AudioHelper.toggle(this)
                    syncNotification()
                }
                is ModelData.Song -> {
                    isSongPlayingState.value = !isSongPlayingState.value
                    syncNotification()
                }
            }
            return
        }
        media = item
        currentMediaState.value = item
        if (!auto) {
            // A pick of the user's own is a fresh start for the advance and error bookkeeping.
            isAdvancePending = false
            consecutiveSongErrors = 0
        }

        when (item) {
            is ModelData.Audio -> {
                // Audio output playback
                haltVideo()
                isSongPlayingState.value = false
                isPreparingSongState.value = false
                AudioHelper.release(this)
                syncNotification()
            }
            is ModelData.Song -> {
                // Also cancels a video still preparing, which would otherwise start over the song.
                haltVideo()
                AudioHelper.stop(this)
                if (!isSongPlayingState.value) {
                    isPreparingSongState.value = true
                }
                isSongPlayingState.value = true
                syncNotification()
            }
            is ModelData.Video -> {
                AudioHelper.stop(this)
                isSongPlayingState.value = false
                isPreparingSongState.value = false
                if (onChromecast(item, MediaInfo.UNKNOWN_DURATION, 0, true)) {
                    haltVideo()
                    syncNotification()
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
                val duration = player.video.durationOr(MediaInfo.UNKNOWN_DURATION)
                val time = player.video.positionMs.toLong()
                if (player.isPlaying) {
                    player.pause()
                    isVideoPlayingState.value = false
                    syncNotification()
                }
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
                    // The seek happens in the prepared callback; seeking now would throw.
                    startVideoPlayback(it)
                }
            }
        }

        override fun onSessionEnded(p0: CastSession, p1: Int) {}
    }

    private val connection = object : ServiceConnection {
        override fun onServiceConnected(className: ComponentName, service: IBinder) {
            val binder = service as NotifyService.MainBinder
            this@MainActivity.fsNotification = binder.service
            syncNotification()
        }

        override fun onServiceDisconnected(className: ComponentName) {
            this@MainActivity.fsNotification = null
        }
    }

    private val receiver = object : BroadcastReceiver() {
        override fun onReceive(p0: Context?, p1: Intent?) {
            when (p1?.action) {
                ReceiverMain.ON_EXIT -> {
                    // Exit ends playback as well as the notification, so nothing keeps playing
                    // with no way to control it.
                    isServiceWanted = false
                    stopPlayback()
                    fsNotification?.onExitPressed()
                }
                ReceiverMain.ON_PLAY -> {
                    when (media) {
                        is ModelData.Audio -> AudioHelper.toggle(this@MainActivity)
                        // The song lives in a WebView, so the toggle is the shared play state.
                        is ModelData.Song -> isSongPlayingState.value = !isSongPlayingState.value
                        is ModelData.Video -> toggleVideo()
                        null -> Unit
                    }
                    syncNotification()
                }
                AudioManager.ACTION_AUDIO_BECOMING_NOISY -> pauseForNoisyOutput()
            }
        }
    }

    companion object {
        private const val DUCKED_VOLUME = 0.2f

        lateinit var player: PlayerMedia
            private set
        var media: ModelData.Media? = null
    }
}
