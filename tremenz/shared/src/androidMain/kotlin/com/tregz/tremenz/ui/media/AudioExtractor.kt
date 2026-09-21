package com.tregz.tremenz.ui.media

import android.media.MediaPlayer
import android.util.Log
import com.google.firebase.functions.functions
import com.google.firebase.Firebase
import kotlinx.coroutines.tasks.await

object AudioExtractor {
    private var mediaPlayer: MediaPlayer? = null
    private val functions = Firebase.functions.apply {
        useEmulator("10.0.2.2", 5001)
    }

    suspend fun extractAndPlayTransition(videoId: String, fadeDurationMs: Long = 8000L) {
        try {
            Log.d("AudioExtractor", "Extracting audio for video: $videoId")
            val result = functions.getHttpsCallable("extractAudioUrl").call(mapOf("videoId" to videoId)).await()
            val data = result.data as? Map<*, *>
            val url = data?.get("url") as? String
            
            if (url != null) {
                Log.d("AudioExtractor", "Successfully extracted URL, starting MediaPlayer")
                playAudio(url, fadeDurationMs)
            } else {
                Log.e("AudioExtractor", "No URL in response: $data")
            }
        } catch (e: Exception) {
            Log.e("AudioExtractor", "Failed to extract audio", e)
        }
    }

    private fun playAudio(url: String, fadeDurationMs: Long) {
        stopAudio()
        mediaPlayer = MediaPlayer().apply {
            setDataSource(url)
            // Do not set AudioAttributes with AUDIO_FOCUS so it doesn't steal focus
            prepareAsync()
            setOnPreparedListener { mp ->
                Log.d("AudioExtractor", "MediaPlayer prepared, starting playback")
                mp.start()
                mp.setVolume(0f, 0f)
                startFadeIn(mp, fadeDurationMs)
            }
            setOnErrorListener { _, what, extra ->
                Log.e("AudioExtractor", "MediaPlayer error: what=$what extra=$extra")
                true
            }
        }
    }

    private fun startFadeIn(mp: MediaPlayer, durationMs: Long) {
        val steps = 40
        val stepDelay = durationMs / steps
        var currentStep = 0

        val handler = android.os.Handler(android.os.Looper.getMainLooper())
        val runnable = object : Runnable {
            override fun run() {
                if (mediaPlayer != mp || !mp.isPlaying) return
                currentStep++
                val volume = currentStep.toFloat() / steps
                mp.setVolume(volume, volume)
                if (currentStep < steps) {
                    handler.postDelayed(this, stepDelay)
                } else {
                    stopAudio()
                }
            }
        }
        handler.post(runnable)
    }

    fun stopAudio() {
        mediaPlayer?.let {
            if (it.isPlaying) {
                it.stop()
            }
            it.release()
        }
        mediaPlayer = null
    }
}
