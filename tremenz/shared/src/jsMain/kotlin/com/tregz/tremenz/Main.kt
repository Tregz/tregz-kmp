package com.tregz.tremenz

import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.ExperimentalComposeUiApi
import androidx.compose.ui.window.ComposeViewport
import com.tregz.tremenz.io.cloud.CloudSource
import com.tregz.tremenz.io.model.ModelData
import com.tregz.tremenz.io.model.ModelRepository
import com.tregz.tremenz.io.model.loadMixes
import com.tregz.tremenz.io.model.loadSongs
import com.tregz.tremenz.io.player.PlayerMedia
import com.tregz.tremenz.ui.theme.TregzTheme
import kotlinx.browser.document
import kotlinx.browser.window
import org.w3c.dom.HTMLElement
import org.w3c.dom.events.EventListener

@OptIn(ExperimentalComposeUiApi::class)
fun main() {
    val container = (document.getElementById("root") as? HTMLElement) ?: document.body!!
    document.getElementById("intro")?.remove()
    ComposeViewport(container) {
        TregzTheme {
            var currentMedia by remember { mutableStateOf<ModelData.Media?>(null) }
            var isVideoPlaying by remember { mutableStateOf(false) }
            var isPreparingVideo by remember { mutableStateOf(false) }
            var isSongPlaying by remember { mutableStateOf(false) }
            var isPreparingSong by remember { mutableStateOf(false) }
            var isContinuousMix by remember { mutableStateOf(true) }
            var hasAcceptedTerms by remember { mutableStateOf(isTermsAccepted()) }

            val player = remember { PlayerMedia() }
            val cloud = remember { CloudSource() }

            LaunchedEffect(cloud) {
                ModelRepository.loadMixes()
                ModelRepository.loadSongs()
                cloud.sync()
            }

            LaunchedEffect(player) {
                val element = player.element
                element.addEventListener("canplay", EventListener {
                    player.start()
                })
                element.addEventListener("playing", EventListener {
                    isPreparingVideo = false
                    isVideoPlaying = true
                    element.style.visibility = "visible"
                })
                element.addEventListener("waiting", EventListener {
                    isPreparingVideo = true
                    element.style.visibility = "hidden"
                })
                element.addEventListener("pause", EventListener {
                    if (!isPreparingVideo) isVideoPlaying = false
                })
                element.addEventListener("ended", EventListener {
                    isVideoPlaying = false
                    isPreparingVideo = false
                    element.style.visibility = "hidden"
                })
                element.addEventListener("error", EventListener {
                    console.error("Video error on element", element.error)
                    isPreparingVideo = false
                    isVideoPlaying = false
                    element.style.visibility = "hidden"
                })
            }

            var lastAutoAdvancedSongId by remember { mutableStateOf<String?>(null) }

            fun playNextSong(reason: String) {
                val currentSong = currentMedia as? ModelData.Song ?: return
                if (lastAutoAdvancedSongId == currentSong.id) {
                    console.log("playNextSong (web): already advanced for song ${currentSong.id} (reason: $reason), ignoring")
                    return
                }
                lastAutoAdvancedSongId = currentSong.id
                // The active queue, not the whole catalogue: it is one channel's hour while the
                // Channels tab is driving playback, and every song otherwise.
                val songs = ModelRepository.ACTIVE_SONGS
                if (songs.isEmpty()) return
                val currentIndex = songs.indexOfFirst { it.id == currentSong.id }
                val nextIndex = if (currentIndex in 0 until songs.size - 1) currentIndex + 1 else 0
                val nextSong = songs[nextIndex]
                console.log("playNextSong (web): advancing to (${nextIndex + 1}/${songs.size}): ${nextSong.id} - ${nextSong.name} (reason: $reason)")
                currentMedia = nextSong
                isSongPlaying = true
            }

            App(
                currentMedia = currentMedia,
                player = player,
                isPreparingVideo = isPreparingVideo,
                isVideoPlaying = isVideoPlaying,
                onVideoPlayToggle = { play ->
                    if (play) {
                        player.start()
                        isVideoPlaying = true
                    } else {
                        player.pause()
                        isVideoPlaying = false
                    }
                },
                isPreparingSong = isPreparingSong,
                isSongPlaying = isSongPlaying,
                onSongPlayToggle = { isSongPlaying = it },
                onSongStateChange = { state ->
                    when (state) {
                        1 -> {
                            isPreparingSong = false
                            isSongPlaying = true
                        }
                        2 -> {
                            if (!isPreparingSong) isSongPlaying = false
                        }
                        3 -> isPreparingSong = true
                        0 -> {
                            isPreparingSong = false
                            isSongPlaying = false
                            if (isContinuousMix) {
                                playNextSong("ended")
                            }
                        }
                    }
                },
                onSongError = {
                    isPreparingSong = false
                    isSongPlaying = false
                    if (isContinuousMix) {
                        playNextSong("error_$it")
                    }
                },
                onSongEnding = {
                    if (isContinuousMix) {
                        playNextSong("ending")
                    }
                },
                onSongAdDetected = {
                    if (isContinuousMix) {
                        playNextSong("ad_detected")
                    }
                },
                isContinuousMix = isContinuousMix,
                onContinuousMixToggle = { isContinuousMix = it },
                fsNotification = null,
                hasAcceptedTerms = hasAcceptedTerms,
                onAcceptTerms = {
                    hasAcceptedTerms = true
                    saveTermsAccepted()
                },
                onStopPlayback = {
                    player.stop()
                    isVideoPlaying = false
                    isPreparingVideo = false
                    isSongPlaying = false
                    isPreparingSong = false
                    currentMedia = null
                    lastAutoAdvancedSongId = null
                },
                onOpenLink = { url -> window.open(url, "_blank") },
                onPlayMedia = { media ->
                    if (currentMedia == media) {
                        when (media) {
                            is ModelData.Song -> isSongPlaying = !isSongPlaying
                            is ModelData.Audio -> {}
                            else -> {
                                if (player.isPlaying) {
                                    player.pause()
                                    isVideoPlaying = false
                                } else {
                                    player.start()
                                    isVideoPlaying = true
                                }
                            }
                        }
                    } else {
                        val wasSongPlaying = isSongPlaying && currentMedia is ModelData.Song
                        currentMedia = media
                        when (media) {
                            is ModelData.Song -> {
                                player.stop()
                                player.element.style.visibility = "hidden"
                                isVideoPlaying = false
                                isPreparingVideo = false
                                if (!wasSongPlaying) {
                                    isPreparingSong = true
                                }
                                isSongPlaying = true
                                lastAutoAdvancedSongId = null
                            }
                            is ModelData.Video -> {
                                isSongPlaying = false
                                isPreparingSong = false
                                isPreparingVideo = true
                                isVideoPlaying = false
                                player.element.style.visibility = "hidden"
                                val url = media.mediaUrl
                                if (url != null) {
                                    player.load(url)
                                    player.start()
                                } else {
                                    isPreparingVideo = false
                                }
                            }
                            is ModelData.Audio -> {
                                player.stop()
                                player.element.style.visibility = "hidden"
                                isVideoPlaying = false
                                isPreparingVideo = false
                                isSongPlaying = false
                                isPreparingSong = false
                                lastAutoAdvancedSongId = null
                            }
                        }
                    }
                }
            )
        }
    }
}

private const val STORAGE_KEY_TERMS = "terms"

private fun isTermsAccepted(): Boolean {
    return try {
        window.localStorage.getItem(STORAGE_KEY_TERMS) == "true"
    } catch (_: Throwable) {
        false
    }
}

private fun saveTermsAccepted() {
    try {
        window.localStorage.setItem(STORAGE_KEY_TERMS, "true")
    } catch (_: Throwable) {
        // Storage access may be blocked in some browser settings
    }
}
