package com.miksing.app

import android.app.Application
import android.content.Context
import android.media.AudioAttributes
import android.media.AudioFocusRequest
import android.media.AudioManager
import android.media.MediaPlayer
import android.net.Uri
import android.provider.OpenableColumns
import androidx.lifecycle.AndroidViewModel
import androidx.lifecycle.viewModelScope
import com.miksing.SeparationMode
import com.miksing.SeparationProgress
import com.miksing.SeparationResult
import com.miksing.dsp.DspWavReader
import com.miksing.dsp.LocalDspSeparator
import kotlinx.coroutines.CancellationException
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.Job
import kotlinx.coroutines.currentCoroutineContext
import kotlinx.coroutines.delay
import kotlinx.coroutines.ensureActive
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update
import kotlinx.coroutines.isActive
import kotlinx.coroutines.launch
import kotlinx.coroutines.sync.Mutex
import kotlinx.coroutines.sync.withLock
import kotlinx.coroutines.withContext
import java.io.File
import java.io.FileOutputStream
import java.io.IOException
import java.io.InputStream
import java.io.OutputStream
import java.util.Locale

enum class PlaybackStem {
    ORIGINAL,
    VOCALS,
    INSTRUMENTAL
}

data class UiState(
    val isDemoSelected: Boolean = true,
    val inputFileName: String = "demo_track.wav",
    val inputUri: Uri? = null,
    val isImporting: Boolean = false,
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
    private var playerPrepared = false
    private var playerDurationMs = 0
    private var progressTrackingJob: Job? = null
    private var separationJob: Job? = null
    private val importMutex = Mutex()

    private val audioManager: AudioManager? by lazy {
        getApplication<Application>().getSystemService(AudioManager::class.java)
    }
    private var focusRequest: AudioFocusRequest? = null
    private val focusListener = AudioManager.OnAudioFocusChangeListener { change ->
        when (change) {
            AudioManager.AUDIOFOCUS_LOSS -> {
                pausePlayback()
                abandonAudioFocus()
            }
            AudioManager.AUDIOFOCUS_LOSS_TRANSIENT,
            AudioManager.AUDIOFOCUS_LOSS_TRANSIENT_CAN_DUCK -> pausePlayback()
            else -> Unit
        }
    }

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
                deleteStaleCacheFiles()
                if (!demoFile.exists() || demoFile.length() < MIN_WAV_BYTES) {
                    // Generate beside the target and rename so a reader never sees a partial file.
                    val staged = File(demoFile.parentFile, "${demoFile.name}.tmp")
                    try {
                        AudioGenerator.generateDemoWav(staged)
                        moveReplacing(staged, demoFile)
                    } finally {
                        staged.delete()
                    }
                }
            } catch (e: CancellationException) {
                throw e
            } catch (e: Exception) {
                _uiState.update { it.copy(error = "Failed to generate demo track: ${e.message}") }
            }
        }
    }

    /** Removes leftovers of imports and stem writes from earlier processes. */
    private fun deleteStaleCacheFiles() {
        getApplication<Application>().cacheDir.listFiles()?.forEach { file ->
            val stale = file.name.endsWith(".tmp") ||
                (file.name.startsWith(IMPORTED_PREFIX) && file != customAudioFile)
            if (stale) file.delete()
        }
    }

    fun selectDemo() {
        if (_uiState.value.isSeparating || _uiState.value.isImporting) return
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
        if (_uiState.value.isSeparating || _uiState.value.isImporting) return
        stopPlayback()
        _uiState.update { it.copy(isImporting = true, error = null) }
        val context = getApplication<Application>()
        viewModelScope.launch(Dispatchers.IO) {
            // One import at a time; every import stages into its own uniquely named temp file.
            importMutex.withLock {
                var staged: File? = null
                try {
                    val fileName = getFileName(context, uri) ?: "imported_track.wav"
                    val stagedFile = File.createTempFile("import_", ".tmp", context.cacheDir)
                    staged = stagedFile

                    val input = context.contentResolver.openInputStream(uri)
                        ?: throw IOException("Could not open the selected file")
                    input.use { source ->
                        FileOutputStream(stagedFile).use { sink -> copyBounded(source, sink) }
                    }

                    // Validate WAV file format immediately on import
                    validateWavFile(stagedFile)

                    val imported = File(context.cacheDir, "$IMPORTED_PREFIX${System.nanoTime()}.wav")
                    moveReplacing(stagedFile, imported)
                    staged = null

                    val previous = customAudioFile
                    customAudioFile = imported
                    if (previous != null && previous != imported) previous.delete()

                    _uiState.update {
                        it.copy(
                            isImporting = false,
                            isDemoSelected = false,
                            inputFileName = fileName,
                            inputUri = uri,
                            isSeparated = false,
                            vocalsFileExists = false,
                            instrumentalFileExists = false,
                            error = null
                        )
                    }
                } catch (e: CancellationException) {
                    _uiState.update { it.copy(isImporting = false) }
                    throw e
                } catch (e: OutOfMemoryError) {
                    _uiState.update { it.copy(isImporting = false, error = "Failed to load audio: file is too large for this device") }
                } catch (e: Exception) {
                    // The previous selection (if any) stays valid; only the failed import is discarded.
                    _uiState.update { it.copy(isImporting = false, error = "Failed to load audio: ${e.localizedMessage ?: e.message}") }
                } finally {
                    staged?.delete()
                }
            }
        }
    }

    fun runSourceSeparation() {
        val current = _uiState.value
        if (current.isSeparating || current.isImporting) return
        stopPlayback()

        // Snapshot the input now: the selection is locked while separating, and the stems belong to it.
        val inputFile = if (current.isDemoSelected) demoFile else customAudioFile

        _uiState.update {
            it.copy(
                isSeparating = true,
                separationProgress = 0f,
                currentStepText = "Reading audio data...",
                error = null
            )
        }

        separationJob = viewModelScope.launch(Dispatchers.Default) {
            try {
                if (inputFile == null || !inputFile.exists()) {
                    throw IllegalStateException("Input audio file not found.")
                }
                if (inputFile.length() > MAX_AUDIO_BYTES) {
                    throw IllegalStateException("Audio file is too large to process (limit ${MAX_AUDIO_BYTES / BYTES_PER_MB} MB).")
                }

                val audioData = inputFile.readBytes()
                val separator = LocalDspSeparator()

                // Step 1: Separate vocals
                _uiState.update { it.copy(currentStepText = "Extracting Vocals (Acapella)...") }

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

                val vocals = vocalBytes ?: throw IllegalStateException("Failed to extract vocals stem.")
                writeAtomically(vocalsFile, vocals)

                // Step 2: Separate instrumental
                _uiState.update { it.copy(currentStepText = "Extracting Instrumental...") }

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

                val instrumental = instrumentalBytes ?: throw IllegalStateException("Failed to extract instrumental stem.")
                writeAtomically(instrumentalFile, instrumental)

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
            } catch (e: CancellationException) {
                _uiState.update { it.copy(isSeparating = false, currentStepText = "Separation cancelled.") }
                throw e
            } catch (e: OutOfMemoryError) {
                _uiState.update {
                    it.copy(
                        isSeparating = false,
                        currentStepText = "Separation failed.",
                        error = "Separation failed: audio file is too large for this device"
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

                // If media player is already set up for the requested stem, toggle play/pause
                val existing = mediaPlayer
                if (existing != null && _uiState.value.currentStem == stem) {
                    if (!playerPrepared) return@launch // still preparing; ignore extra taps
                    if (existing.isPlaying) {
                        existing.pause()
                        _uiState.update { it.copy(isPlaying = false) }
                        stopProgressTracking()
                    } else if (requestAudioFocus()) {
                        existing.start()
                        _uiState.update { it.copy(isPlaying = true) }
                        startProgressTracking()
                    } else {
                        _uiState.update { it.copy(error = "Playback error: audio focus was not granted") }
                    }
                    return@launch
                }

                // Otherwise, release current player and initialise a new one asynchronously
                stopPlayback()
                prepareStem(stem, sourceFile)
            } catch (e: CancellationException) {
                throw e
            } catch (e: Exception) {
                releasePlayerAfterFailure("Playback error: ${e.message}")
            }
        }
    }

    private fun prepareStem(stem: PlaybackStem, sourceFile: File) {
        val player = MediaPlayer()
        mediaPlayer = player
        playerPrepared = false
        playerDurationMs = 0
        try {
            player.setAudioAttributes(playbackAttributes())
            player.setDataSource(sourceFile.absolutePath)
            player.setOnErrorListener { failed, what, extra ->
                if (mediaPlayer === failed) {
                    releasePlayerAfterFailure("Playback error ($what/$extra)")
                } else {
                    failed.release()
                }
                true
            }
            player.setOnCompletionListener { finished ->
                if (mediaPlayer !== finished) return@setOnCompletionListener
                _uiState.update {
                    it.copy(
                        isPlaying = false,
                        playbackPosition = 1f,
                        playbackCurrentTimeText = formatTime(playerDurationMs)
                    )
                }
                stopProgressTracking()
            }
            player.setOnPreparedListener { prepared ->
                if (mediaPlayer !== prepared) return@setOnPreparedListener
                try {
                    playerPrepared = true
                    playerDurationMs = prepared.duration.coerceAtLeast(0)
                    if (!requestAudioFocus()) {
                        _uiState.update {
                            it.copy(
                                isPlaying = false,
                                playbackDurationText = formatTime(playerDurationMs),
                                error = "Playback error: audio focus was not granted"
                            )
                        }
                        return@setOnPreparedListener
                    }
                    prepared.start()
                    _uiState.update {
                        it.copy(
                            isPlaying = true,
                            playbackDurationText = formatTime(playerDurationMs),
                            playbackCurrentTimeText = "00:00",
                            playbackPosition = 0f
                        )
                    }
                    startProgressTracking()
                } catch (e: IllegalStateException) {
                    releasePlayerAfterFailure("Playback error: ${e.message}")
                }
            }

            _uiState.update {
                it.copy(
                    currentStem = stem,
                    isPlaying = false,
                    playbackDurationText = "00:00",
                    playbackCurrentTimeText = "00:00",
                    playbackPosition = 0f,
                    error = null
                )
            }
            player.prepareAsync() // never block the main thread on file I/O
        } catch (e: Exception) {
            releasePlayerAfterFailure("Playback error: ${e.message}")
        }
    }

    private fun playbackAttributes(): AudioAttributes = AudioAttributes.Builder()
        .setUsage(AudioAttributes.USAGE_MEDIA)
        .setContentType(AudioAttributes.CONTENT_TYPE_MUSIC)
        .build()

    private fun requestAudioFocus(): Boolean {
        val manager = audioManager ?: return true
        // Re-requesting with the same request object is idempotent and regains focus after a loss.
        val request = focusRequest ?: AudioFocusRequest.Builder(AudioManager.AUDIOFOCUS_GAIN)
            .setAudioAttributes(playbackAttributes())
            .setOnAudioFocusChangeListener(focusListener)
            .build()
        val granted = manager.requestAudioFocus(request) == AudioManager.AUDIOFOCUS_REQUEST_GRANTED
        if (granted) focusRequest = request
        return granted
    }

    private fun abandonAudioFocus() {
        focusRequest?.let { audioManager?.abandonAudioFocusRequest(it) }
        focusRequest = null
    }

    private fun releasePlayerAfterFailure(message: String) {
        stopPlayback()
        _uiState.update { it.copy(error = message) }
    }

    fun pausePlayback() {
        val player = mediaPlayer ?: return
        if (!playerPrepared) return
        try {
            if (player.isPlaying) {
                player.pause()
                _uiState.update { it.copy(isPlaying = false) }
                stopProgressTracking()
            }
        } catch (e: IllegalStateException) {
            releasePlayerAfterFailure("Playback error: ${e.message}")
        }
    }

    fun seekTo(position: Float) {
        val player = mediaPlayer ?: return
        if (!playerPrepared || playerDurationMs <= 0) return
        try {
            val seekTarget = (position.coerceIn(0f, 1f) * playerDurationMs).toInt()
            player.seekTo(seekTarget)
            _uiState.update {
                it.copy(
                    playbackPosition = position,
                    playbackCurrentTimeText = formatTime(seekTarget)
                )
            }
        } catch (e: IllegalStateException) {
            releasePlayerAfterFailure("Playback error: ${e.message}")
        }
    }

    private fun startProgressTracking() {
        stopProgressTracking()
        progressTrackingJob = viewModelScope.launch(Dispatchers.Main) {
            while (isActive) {
                val player = mediaPlayer
                if (player != null && playerPrepared && playerDurationMs > 0) {
                    try {
                        if (player.isPlaying) {
                            val currentPos = player.currentPosition
                            _uiState.update {
                                it.copy(
                                    playbackPosition = (currentPos.toFloat() / playerDurationMs).coerceIn(0f, 1f),
                                    playbackCurrentTimeText = formatTime(currentPos)
                                )
                            }
                        }
                    } catch (e: IllegalStateException) {
                        // Player was released underneath us; the next stop/failure path cleans up.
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
        val player = mediaPlayer
        mediaPlayer = null
        playerPrepared = false
        playerDurationMs = 0
        if (player != null) {
            try {
                player.setOnErrorListener(null)
                player.setOnPreparedListener(null)
                player.setOnCompletionListener(null)
                if (player.isPlaying) {
                    player.stop()
                }
            } catch (e: IllegalStateException) {
                // Error or idle state: nothing to stop, release below still runs.
            } finally {
                player.release()
            }
        }
        abandonAudioFocus()
        _uiState.update {
            it.copy(
                isPlaying = false,
                playbackPosition = 0f,
                playbackCurrentTimeText = "00:00"
            )
        }
    }

    override fun onCleared() {
        separationJob?.cancel()
        separationJob = null
        stopPlayback()
        super.onCleared()
    }

    /**
     * Validates an imported file with the shared RIFF chunk walker. Only files up to
     * [MAX_AUDIO_BYTES] ever reach this point, so reading the file whole is bounded.
     */
    private fun validateWavFile(file: File) {
        if (file.length() > MAX_AUDIO_BYTES) {
            throw IllegalArgumentException("File is too large (limit ${MAX_AUDIO_BYTES / BYTES_PER_MB} MB)")
        }
        DspWavReader.parseStereo16(file.readBytes())
    }

    private suspend fun copyBounded(input: InputStream, output: OutputStream) {
        val buffer = ByteArray(COPY_BUFFER_BYTES)
        var total = 0L
        while (true) {
            currentCoroutineContext().ensureActive()
            val read = input.read(buffer)
            if (read < 0) break
            total += read
            if (total > MAX_AUDIO_BYTES) {
                throw IOException("File is too large (limit ${MAX_AUDIO_BYTES / BYTES_PER_MB} MB)")
            }
            output.write(buffer, 0, read)
        }
    }

    /** Writes [bytes] next to [target] and renames, so a full disk never leaves a partial stem behind. */
    private suspend fun writeAtomically(target: File, bytes: ByteArray) = withContext(Dispatchers.IO) {
        val staged = File(target.parentFile, "${target.name}.tmp")
        try {
            staged.writeBytes(bytes)
            moveReplacing(staged, target)
        } finally {
            staged.delete()
        }
    }

    private fun moveReplacing(from: File, to: File) {
        if (to.exists() && !to.delete()) {
            throw IOException("Could not replace ${to.name}")
        }
        if (!from.renameTo(to)) {
            throw IOException("Could not move ${from.name} into place")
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
        val totalSeconds = ms.coerceAtLeast(0) / 1000
        val minutes = totalSeconds / 60
        val seconds = totalSeconds % 60
        return String.format(Locale.ROOT, "%02d:%02d", minutes, seconds)
    }

    private companion object {
        const val BYTES_PER_MB = 1024L * 1024L
        const val MAX_AUDIO_BYTES = 100L * BYTES_PER_MB
        const val COPY_BUFFER_BYTES = 64 * 1024
        const val MIN_WAV_BYTES = 44L
        const val IMPORTED_PREFIX = "imported_input_"
    }
}
