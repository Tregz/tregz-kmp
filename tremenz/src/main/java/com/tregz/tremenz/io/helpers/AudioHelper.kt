package com.tregz.tremenz.io.helpers

import android.content.Context
import android.media.AudioAttributes
import android.media.AudioFocusRequest
import android.media.AudioManager
import android.os.Build
import android.os.Handler
import android.os.Looper
import android.util.Log
import com.tregz.tremenz.io.utils.BuildUtil

object AudioHelper {
    private val tag = AudioHelper::class.simpleName
    private val handler = Handler(Looper.getMainLooper())
    private val listener = ChangeListener()
    var request: AudioFocusRequest? = null

    val isPaused: Boolean get() = if (BuildUtil.getSdkVersion() >= Build.VERSION_CODES.S) {
        request?.focusGain?.let {
        it == AudioManager.AUDIOFOCUS_GAIN ||
                it == AudioManager.AUDIOFOCUS_GAIN_TRANSIENT
    } ?: false } else { false }

    fun getAudioManager(context: Context?) =
        context?.getSystemService(Context.AUDIO_SERVICE) as? AudioManager

    private fun pause(manager: AudioManager) {
        val focusGain = AudioManager.AUDIOFOCUS_GAIN_TRANSIENT
        if (BuildUtil.getSdkVersion() >= Build.VERSION_CODES.O) {
            request = AudioFocusRequest.Builder(focusGain).run {
                setAudioAttributes(AudioAttributes.Builder().run {
                    setUsage(AudioAttributes.USAGE_MEDIA)
                    setContentType(AudioAttributes.CONTENT_TYPE_MUSIC)
                    build()
                })
                setAcceptsDelayedFocusGain(true)
                setOnAudioFocusChangeListener(listener, handler)
                build()
            }.also {
                manager.requestAudioFocus(it)
            }
        } else {
            @Suppress("DEPRECATION")
            manager.requestAudioFocus(
                listener,
                AudioManager.STREAM_MUSIC,
                focusGain)
        }
    }

    private fun play(manager: AudioManager) {
        if (BuildUtil.getSdkVersion() >= Build.VERSION_CODES.O) {
            request?.let { manager.abandonAudioFocusRequest(it) }
        } else {
            @Suppress("DEPRECATION")
            manager.abandonAudioFocus(listener)
        }
        request = null
    }

    fun toggle(context: Context?) {
        Log.d(tag, "Should toggle $isPaused")
        getAudioManager(context)?.let {
            if (isPaused) play(it) else pause(it)
        }
    }

    fun stop(context: Context?) {
//        if (!isPaused)
        getAudioManager(context)?.let {
            pause(it)
        }
    }

    private class ChangeListener: AudioManager.OnAudioFocusChangeListener {
        override fun onAudioFocusChange(focusChange: Int) {
            when (focusChange) {
                AudioManager.AUDIOFOCUS_GAIN ->
                    Log.d(tag, "AudioFocus.GAIN")
                AudioManager.AUDIOFOCUS_LOSS ->
                    Log.d(tag, "AudioFocus.LOSS")
                AudioManager.AUDIOFOCUS_LOSS_TRANSIENT ->
                    Log.d(tag, "AudioFocus.LOSS_TRANSIENT")
                AudioManager.AUDIOFOCUS_LOSS_TRANSIENT_CAN_DUCK ->
                    Log.d(tag, "AudioFocus.LOSS_TRANSIENT_CAN_DUCK")
            }
        }
    }
}