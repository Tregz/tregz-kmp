package com.tregz.tremenz.io.audio

import android.content.Context
import android.media.AudioAttributes
import android.media.AudioFocusRequest
import android.media.AudioManager
import android.os.Build
import android.os.Handler
import android.os.Looper
import android.util.Log

/**
 * Two independent audio-focus holders.
 *
 * The *hold* silences the embedded Mixcloud/SoundCloud widget: its WebView plays on its own focus,
 * so taking transient focus makes it pause and abandoning the focus lets it resume. The *playback*
 * focus belongs to the native video player and reports loss, ducking and gain to the host.
 */
object AudioHelper {
    private val tag = AudioHelper::class.simpleName
    private val handler = Handler(Looper.getMainLooper())
    private val holdListener = AudioManager.OnAudioFocusChangeListener { change ->
        Log.d(tag, "Hold focus change: $change")
    }
    private var holdRequest: AudioFocusRequest? = null

    private var playbackListener: AudioManager.OnAudioFocusChangeListener? = null
    private var playbackRequest: AudioFocusRequest? = null

    /** True while the embedded widget is silenced by a focus hold. */
    @Volatile
    var isHeld: Boolean = false
        private set

    fun getAudioManager(context: Context?) =
        context?.getSystemService(Context.AUDIO_SERVICE) as? AudioManager

    private fun focusRequest(listener: AudioManager.OnAudioFocusChangeListener, gain: Int) =
        AudioFocusRequest.Builder(gain).run {
            setAudioAttributes(AudioAttributes.Builder().run {
                setUsage(AudioAttributes.USAGE_MEDIA)
                setContentType(AudioAttributes.CONTENT_TYPE_MUSIC)
                build()
            })
            setAcceptsDelayedFocusGain(true)
            setOnAudioFocusChangeListener(listener, handler)
            build()
        }

    private fun granted(result: Int) =
        result == AudioManager.AUDIOFOCUS_REQUEST_GRANTED ||
            result == AudioManager.AUDIOFOCUS_REQUEST_DELAYED

    private fun hold(manager: AudioManager) {
        if (isHeld) return
        val gain = AudioManager.AUDIOFOCUS_GAIN_TRANSIENT
        val result = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            focusRequest(holdListener, gain).let {
                holdRequest = it
                manager.requestAudioFocus(it)
            }
        } else {
            @Suppress("DEPRECATION")
            manager.requestAudioFocus(holdListener, AudioManager.STREAM_MUSIC, gain)
        }
        isHeld = granted(result)
    }

    private fun release(manager: AudioManager) {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            holdRequest?.let { manager.abandonAudioFocusRequest(it) }
        } else {
            @Suppress("DEPRECATION")
            manager.abandonAudioFocus(holdListener)
        }
        holdRequest = null
        isHeld = false
    }

    /** Silences the embedded widget when it is playing, resumes it when it is held. */
    fun toggle(context: Context?) {
        Log.d(tag, "Should toggle, held=$isHeld")
        getAudioManager(context)?.let {
            if (isHeld) release(it) else hold(it)
        }
    }

    /** Silences the embedded widget because something else is about to play. */
    fun stop(context: Context?) {
        getAudioManager(context)?.let { hold(it) }
    }

    /** Gives focus back so the embedded widget (or other apps) can play again. */
    fun release(context: Context?) {
        getAudioManager(context)?.let { release(it) }
    }

    /**
     * Takes focus for native playback. [onChange] receives the raw `AUDIOFOCUS_*` code so the host
     * can pause on loss, duck, and resume on gain. Returns false when the system refuses.
     */
    fun acquirePlayback(context: Context?, onChange: (Int) -> Unit): Boolean {
        val manager = getAudioManager(context) ?: return false
        releasePlayback(context)
        val listener = AudioManager.OnAudioFocusChangeListener { onChange(it) }
        playbackListener = listener
        val gain = AudioManager.AUDIOFOCUS_GAIN
        val result = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            focusRequest(listener, gain).let {
                playbackRequest = it
                manager.requestAudioFocus(it)
            }
        } else {
            @Suppress("DEPRECATION")
            manager.requestAudioFocus(listener, AudioManager.STREAM_MUSIC, gain)
        }
        return granted(result)
    }

    fun releasePlayback(context: Context?) {
        val manager = getAudioManager(context) ?: return
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            playbackRequest?.let { manager.abandonAudioFocusRequest(it) }
        } else {
            playbackListener?.let {
                @Suppress("DEPRECATION")
                manager.abandonAudioFocus(it)
            }
        }
        playbackRequest = null
        playbackListener = null
    }
}
