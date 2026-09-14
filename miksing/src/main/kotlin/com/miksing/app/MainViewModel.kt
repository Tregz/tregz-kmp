package com.miksing.app

import android.app.Application
import android.content.Context
import android.media.MediaPlayer
import android.net.Uri
import android.provider.OpenableColumns
import androidx.lifecycle.AndroidViewModel
import androidx.lifecycle.viewModelScope
import com.miksing.SeparationMode
import com.miksing.SeparationProgress
import com.miksing.SeparationResult
import com.miksing.dsp.LocalDspSeparator
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.Job
import kotlinx.coroutines.delay
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext
import java.io.File
import java.io.FileOutputStream

enum class PlaybackStem {
    ORIGINAL,
    VOCALS,
    INSTRUMENTAL
}

data class UiState(
    val isDemoSelected: Boolean = true,
    val inputFileName: String = "demo_track.wav",
    val inputUri: Uri? = null,
    val isSeparating: Boolean = false,
    val separationProgress: Float = 0f,
    val currentStepText: String = "",
    val isSeparated: Boolean = false,
    val vocalsFileExists: Boolean = false,
    val instrumentalFileExists: Boolean = false,
    val isPlaying: Boolean = false,
    val currentStem: PlaybackStem = PlaybackStem.ORIGINAL,
    val playbackPosition: Float = 0f, // 0.0 to 1.0
    val playbackDurationText: String = "00:00",
    val playbackCurrentTimeText: String = "00:00",
    val error: String? = null
)

class MainViewModel(application: Application) : AndroidViewModel(application) {

    private val _uiState = MutableStateFlow(UiState())
    val uiState: StateFlow<UiState> = _uiState.asStateFlow()

    private var mediaPlayer: MediaPlayer? = null
    private var progressTrackingJob: Job? = null
    
    private val demoFile: File by lazy {
        File(getApplication<Application>().cacheDir, "demo_track.wav")
    }
    
    private val vocalsFile: File by lazy {
        File(getApplication<Application>().cacheDir, "vocals_separated.wav")
    }

    private val instrumentalFile: File by lazy {
        File(getApplication<Application>().cacheDir, "instrumental_separated.wav")
    }

    private var customAudioFile: File? = null

    init {
        ensureDemoFileExists()
    }

    private fun ensureDemoFileExists() {
        viewModelScope.launch(Dispatchers.IO) {
            try {
                if (!demoFile.exists()) {
                    AudioGenerator.generateDemoWav(demoFile)
                }
            } catch (e: Exception) {
                _uiState.update { it.copy(error = "Failed to generate demo track: ${e.message}") }
            }
        }
    }

    fun selectDemo() {
        stopPlayback()
        _uiState.update {
            it.copy(
                isDemoSelected = true,
                inputFileName = "demo_track.wav",
                inputUri = null,
                isSeparated = false,
                vocalsFileExists = false,
                instrumentalFileExists = false,
                error = null
            )
        }
    }

    fun selectCustomAudio(uri: Uri) {
        stopPlayback()
        val context = getApplication<Application>()
        viewModelScope.launch(Dispatchers.IO) {
            try {
                val fileName = getFileName(context, uri) ?: "imported_track.wav"
                
                // Copy selected file to cache directory for stable access
                val tempInputFile = File(context.cacheDir, "imported_input.wav")
                context.contentResolver.openInputStream(uri)?.use { input ->
                    FileOutputStream(tempInputFile).use { output ->
                        input.copyTo(output)
                    }
                }
                
                // Validate WAV file format immediately on import
                validateWavFile(tempInputFile)
                
                customAudioFile = tempInputFile

                _uiState.update {
                    it.copy(
                        isDemoSelected = false,
                        inputFileName = fileName,
                        inputUri = uri,
                        isSeparated = false,
                        vocalsFileExists = false,
                        instrumentalFileExists = false,
                        error = null
                    )
                }
            } catch (e: Exception) {
                val tempInputFile = File(context.cacheDir, "imported_input.wav")
                if (tempInputFile.exists()) {
                    tempInputFile.delete()
                }
                customAudioFile = null
                _uiState.update { it.copy(error = "Failed to load audio: ${e.localizedMessage ?: e.message}") }
            }
        }
    }

    fun runSourceSeparation() {
        stopPlayback()
        _uiState.update {
            it.copy(
                isSeparating = true,
                separationProgress = 0f,
                currentStepText = "Reading audio data...",
                error = null
            )
        }

        viewModelScope.launch(Dispatchers.Default) {
            try {
                val inputFile = if (_uiState.value.isDemoSelected) demoFile else customAudioFile
                if (inputFile == null || !inputFile.exists()) {
                    throw IllegalStateException("Input audio file not found.")
                }

                val audioData = inputFile.readBytes()
                val separator = LocalDspSeparator()

                // Step 1: Separate vocals
                withContext(Dispatchers.Main) {
                    _uiState.update { it.copy(currentStepText = "Extracting Vocals (Acapella)...") }
                }
                
                var vocalBytes: ByteArray? = null
                separator.separateWithProgress(audioData, SeparationMode.VOCALS).collect { progress ->
                    when (progress) {
                        is SeparationProgress.Working -> {
                            val totalProgress = progress.percentage * 0.5f // vocals is first 50%
                            _uiState.update { it.copy(separationProgress = totalProgress) }
                        }
                        is SeparationProgress.Done -> {
                            val success = progress.result as? SeparationResult.Success
                            vocalBytes = success?.vocals
                        }
                        is SeparationProgress.Error -> {
                            throw progress.throwable
                        }
                    }
                }

                if (vocalBytes == null) {
                    throw IllegalStateException("Failed to extract vocals stem.")
                }
                vocalsFile.writeBytes(vocalBytes!!)

                // Step 2: Separate instrumental
                withContext(Dispatchers.Main) {
                    _uiState.update { it.copy(currentStepText = "Extracting Instrumental...") }
                }

                var instrumentalBytes: ByteArray? = null
                separator.separateWithProgress(audioData, SeparationMode.INSTRUMENTAL).collect { progress ->
                    when (progress) {
                        is SeparationProgress.Working -> {
                            val totalProgress = 50f + (progress.percentage * 0.5f) // instrumental is next 50%
                            _uiState.update { it.copy(separationProgress = totalProgress) }
                        }
                        is SeparationProgress.Done -> {
                            val success = progress.result as? SeparationResult.Success
                            instrumentalBytes = success?.instrumental
                        }
                        is SeparationProgress.Error -> {
                            throw progress.throwable
                        }
                    }
                }

                if (instrumentalBytes == null) {
                    throw IllegalStateException("Failed to extract instrumental stem.")
                }
                instrumentalFile.writeBytes(instrumentalBytes!!)

                _uiState.update {
                    it.copy(
                        isSeparating = false,
                        separationProgress = 100f,
                        isSeparated = true,
                        vocalsFileExists = true,
                        instrumentalFileExists = true,
                        currentStepText = "Separation completed successfully!"
                    )
                }
            } catch (e: Exception) {
                _uiState.update {
                    it.copy(
                        isSeparating = false,
                        currentStepText = "Separation failed.",
                        error = "Separation failed: ${e.localizedMessage ?: e.message}"
                    )
                }
            }
        }
    }

    fun playStem(stem: PlaybackStem) {
        viewModelScope.launch(Dispatchers.Main) {
            try {
                // Determine file source
                val sourceFile = when (stem) {
                    PlaybackStem.ORIGINAL -> {
                        if (_uiState.value.isDemoSelected) demoFile else customAudioFile
                    }
                    PlaybackStem.VOCALS -> vocalsFile
                    PlaybackStem.INSTRUMENTAL -> instrumentalFile
                }

                if (sourceFile == null || !sourceFile.exists()) {
                    throw IllegalStateException("Audio source file not found for stem $stem.")
                }

                // If media player is playing the requested stem, toggle play/pause
                if (mediaPlayer != null && _uiState.value.currentStem == stem) {
                    if (mediaPlayer!!.isPlaying) {
                        mediaPlayer!!.pause()
                        _uiState.update { it.copy(isPlaying = false) }
                        stopProgressTracking()
                    } else {
                        mediaPlayer!!.start()
                        _uiState.update { it.copy(isPlaying = true) }
                        startProgressTracking()
                    }
                    return@launch
                }

                // Otherwise, release current player and initialize new one
                stopPlayback()

                val player = MediaPlayer().apply {
                    setDataSource(sourceFile.absolutePath)
                    prepare()
                }
                mediaPlayer = player

                _uiState.update {
                    it.copy(
                        currentStem = stem,
                        isPlaying = true,
                        playbackDurationText = formatTime(player.duration),
                        playbackCurrentTimeText = "00:00",
                        playbackPosition = 0f
                    )
                }

                player.setOnCompletionListener {
                    _uiState.update { it.copy(isPlaying = false, playbackPosition = 1f, playbackCurrentTimeText = formatTime(player.duration)) }
                    stopProgressTracking()
                }

                player.start()
                startProgressTracking()

            } catch (e: Exception) {
                _uiState.update { it.copy(error = "Playback error: ${e.message}") }
            }
        }
    }

    fun pausePlayback() {
        mediaPlayer?.let { player ->
            if (player.isPlaying) {
                player.pause()
                _uiState.update { it.copy(isPlaying = false) }
                stopProgressTracking()
            }
        }
    }

    fun seekTo(position: Float) {
        mediaPlayer?.let { player ->
            val seekTarget = (position * player.duration).toInt()
            player.seekTo(seekTarget)
            _uiState.update {
                it.copy(
                    playbackPosition = position,
                    playbackCurrentTimeText = formatTime(seekTarget)
                )
            }
        }
    }

    private fun startProgressTracking() {
        stopProgressTracking()
        progressTrackingJob = viewModelScope.launch(Dispatchers.Main) {
            while (true) {
                mediaPlayer?.let { player ->
                    if (player.isPlaying && player.duration > 0) {
                        val currentPos = player.currentPosition
                        val duration = player.duration
                        _uiState.update {
                            it.copy(
                                playbackPosition = currentPos.toFloat() / duration.toFloat(),
                                playbackCurrentTimeText = formatTime(currentPos)
                            )
                        }
                    }
                }
                delay(200)
            }
        }
    }

    private fun stopProgressTracking() {
        progressTrackingJob?.cancel()
        progressTrackingJob = null
    }

    fun stopPlayback() {
        stopProgressTracking()
        mediaPlayer?.let { player ->
            if (player.isPlaying) {
                player.stop()
            }
            player.release()
        }
        mediaPlayer = null
        _uiState.update {
            it.copy(
                isPlaying = false,
                playbackPosition = 0f,
                playbackCurrentTimeText = "00:00"
            )
        }
    }

    override fun onCleared() {
        super.onCleared()
        stopPlayback()
    }

    private fun validateWavFile(file: File) {
        val bytes = file.readBytes()
        if (bytes.size < 44) {
            throw IllegalArgumentException("Audio data too short to be a valid WAV file")
        }
        
        // Read "RIFF"
        val riff = String(charArrayOf(
            (bytes[0].toInt() and 0xFF).toChar(),
            (bytes[1].toInt() and 0xFF).toChar(),
            (bytes[2].toInt() and 0xFF).toChar(),
            (bytes[3].toInt() and 0xFF).toChar()
        ))
        if (riff != "RIFF") {
            throw IllegalArgumentException("Not a valid RIFF file")
        }
        
        // Read "WAVE"
        val wave = String(charArrayOf(
            (bytes[8].toInt() and 0xFF).toChar(),
            (bytes[9].toInt() and 0xFF).toChar(),
            (bytes[10].toInt() and 0xFF).toChar(),
            (bytes[11].toInt() and 0xFF).toChar()
        ))
        if (wave != "WAVE") {
            throw IllegalArgumentException("Not a valid WAVE file")
        }
        
        // Scan chunks to locate 'fmt '
        var offset = 12
        var fmtOffset = -1
        while (offset + 8 <= bytes.size) {
            val chunkId = String(charArrayOf(
                (bytes[offset].toInt() and 0xFF).toChar(),
                (bytes[offset + 1].toInt() and 0xFF).toChar(),
                (bytes[offset + 2].toInt() and 0xFF).toChar(),
                (bytes[offset + 3].toInt() and 0xFF).toChar()
            ))
            val chunkSize = (bytes[offset + 7].toInt() and 0xFF shl 24) or 
                            (bytes[offset + 6].toInt() and 0xFF shl 16) or 
                            (bytes[offset + 5].toInt() and 0xFF shl 8) or 
                            (bytes[offset + 4].toInt() and 0xFF)
            if (chunkId == "fmt ") {
                fmtOffset = offset
                break
            }
            offset += 8 + chunkSize
        }
        if (fmtOffset == -1) {
            throw IllegalArgumentException("Could not find 'fmt ' chunk in WAV file")
        }
        
        val audioFormat = (((bytes[fmtOffset + 9].toInt() and 0xFF) shl 8) or (bytes[fmtOffset + 8].toInt() and 0xFF)).toShort()
        val numChannels = (((bytes[fmtOffset + 11].toInt() and 0xFF) shl 8) or (bytes[fmtOffset + 10].toInt() and 0xFF)).toShort()
        val bitsPerSample = (((bytes[fmtOffset + 23].toInt() and 0xFF) shl 8) or (bytes[fmtOffset + 22].toInt() and 0xFF)).toShort()
        
        if (audioFormat.toInt() != 1) {
            throw IllegalArgumentException("Only uncompressed PCM WAV is supported (format: $audioFormat)")
        }
        if (numChannels.toInt() != 2) {
            throw IllegalArgumentException("Vocal removal via DSP requires stereo audio (channels: $numChannels)")
        }
        if (bitsPerSample.toInt() != 16) {
            throw IllegalArgumentException("Only 16-bit samples are supported (bits: $bitsPerSample)")
        }
    }

    private fun getFileName(context: Context, uri: Uri): String? {
        var result: String? = null
        if (uri.scheme == "content") {
            context.contentResolver.query(uri, null, null, null, null)?.use { cursor ->
                if (cursor.moveToFirst()) {
                    val index = cursor.getColumnIndex(OpenableColumns.DISPLAY_NAME)
                    if (index != -1) {
                        result = cursor.getString(index)
                    }
                }
            }
        }
        if (result == null) {
            result = uri.path
            val cut = result?.lastIndexOf('/') ?: -1
            if (cut != -1) {
                result = result?.substring(cut + 1)
            }
        }
        return result
    }

    private fun formatTime(ms: Int): String {
        val totalSeconds = ms / 1000
        val minutes = totalSeconds / 60
        val seconds = totalSeconds % 60
        return String.format("%02d:%02d", minutes, seconds)
    }
}
