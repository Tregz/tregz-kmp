package com.tregz.tremenz.io.cloud

import android.util.Log
import com.google.firebase.Firebase
import com.google.firebase.firestore.DocumentSnapshot
import com.google.firebase.firestore.Source
import com.google.firebase.firestore.firestore
import com.google.firebase.storage.storage
import com.tregz.tremenz.io.model.ModelData
import com.tregz.tremenz.io.model.ModelRepository
import com.tregz.tremenz.io.model.ModelStatus
import kotlinx.coroutines.CancellationException
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.CoroutineStart
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.Job
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.coroutineScope
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.launch
import kotlinx.coroutines.tasks.await

class FirebaseCloud {

    private val db = Firebase.firestore

    /**
     * Fetches the three collections once per process. A run already in flight is returned instead
     * of doubled, a finished one is not repeated, and a failed one leaves the way open for a retry:
     * the outcome reaches the UI through [ModelRepository.MIXES_STATUS].
     */
    fun sync(): Job {
        ModelRepository.registerRetry(RETRY) { FirebaseCloud().sync() }
        while (true) {
            val running = inFlight.value
            if (running != null && running.isActive) return running
            if (hasSynced.value) return running ?: Job().also { it.complete() }
            val job = scope.launch(start = CoroutineStart.LAZY) { syncAll() }
            if (inFlight.compareAndSet(running, job)) {
                job.start()
                return job
            }
            job.cancel()
        }
    }

    private suspend fun syncAll() {
        ModelRepository.reportMixes(ModelStatus.LOADING)
        var isComplete = true
        for (path in CloudPath.entries.map { it.lowercase() }) {
            if (!syncCollection(path)) isComplete = false
        }
        if (isComplete) {
            hasSynced.value = true
        } else {
            ModelRepository.reportMixes(ModelStatus.FAILED)
        }
    }

    /** False when the collection could not be read; a document that cannot be mapped is skipped. */
    private suspend fun syncCollection(path: String): Boolean {
        val list = getVideos(path) ?: return false
        coroutineScope {
            for ((audio, video) in list) launch { add(audio, video) }
        }
        return true
    }

    /**
     * Resolves the poster from cloud storage before handing the pair to the repository. The items
     * are published either way — a missing poster must not hide a playlist.
     */
    private suspend fun add(audio: ModelData.Audio?, video: ModelData.Video) {
        val posterUrl = try {
            Firebase.storage.reference.child("${video.path}/ps_${video.name}.jpg").downloadUrl.await().toString()
        } catch (e: CancellationException) {
            throw e
        } catch (e: Exception) {
            null
        }
        ModelRepository.add(audio, video, posterUrl)
    }

    suspend fun getVideos(
        path: String
    ) : List<Pair<ModelData.Audio?, ModelData.Video>>? = fetch(path, Source.DEFAULT)

    suspend fun getVideosFromServer(
        path: String
    ) : List<Pair<ModelData.Audio?, ModelData.Video>>? = fetch(path, Source.SERVER)

    private suspend fun fetch(
        path: String,
        source: Source
    ) : List<Pair<ModelData.Audio?, ModelData.Video>>? {
        return try {
            Log.d(TAG, "Fetching collection '$path' ($source)...")
            val result = db.collection(path).get(source).await()
            Log.d(TAG, "Collection '$path' returned ${result.size()} documents")
            val list = result.documents.mapNotNull { document -> toPair(document, path, source) }
            Log.d(TAG, "Total pairs created for '$path': ${list.size}")
            list
        } catch (exception: CancellationException) {
            throw exception
        } catch (exception: Exception) {
            Log.e(TAG, "Error fetching collection '$path': ${exception.message}", exception)
            null
        }
    }

    /** Null when the document cannot be mapped, so one bad document does not hide the others. */
    private suspend fun toPair(
        document: DocumentSnapshot,
        path: String,
        source: Source
    ): Pair<ModelData.Audio?, ModelData.Video>? {
        return try {
            val data = document.data ?: return null
            val name = data["name"] as? String ?: ""
            val sono = data["sono"] as? String
            val type = data["type"] as? String ?: ""
            val year = (data["year"] as? Number)?.toLong() ?: 0L
            val tracks = tracks(document, source)
            val audio = if (sono != null && (sono.contains("mixcloud") || sono.contains("soundcloud"))) {
                ModelData.Audio(id = document.id, name = name, path = path, sono = sono, type = type, year = year, list = tracks)
            } else {
                null
            }
            val video = ModelData.Video(
                id = document.id,
                host = data["host"] as? String,
                name = name,
                path = path,
                type = type,
                year = year,
                list = tracks
            )
            Pair(audio, video)
        } catch (e: CancellationException) {
            throw e
        } catch (e: Exception) {
            Log.w(TAG, "Skipping document ${document.id} of '$path'", e)
            null
        }
    }

    /** The `list` subcollection; empty, not fatal, when it cannot be read. */
    private suspend fun tracks(document: DocumentSnapshot, source: Source): List<ModelData.Track> {
        return try {
            val subCollection = document.reference.collection("list").get(source).await()
            Log.d(TAG, "Subcollection 'list' for ${document.id} returned ${subCollection.size()} items")
            subCollection.documents.map { item ->
                val data = item.data.orEmpty()
                ModelData.Track(
                    id = item.id,
                    artist = data["artist"] as? String ?: "Undefined artist",
                    cut = data["cut"] as? String,
                    edition = data["edition"] as? String,
                    featuring = data["featuring"] as? String,
                    mix = data["mix"] as? String,
                    title = data["title"] as? String ?: "Undefined title"
                )
            }
        } catch (e: CancellationException) {
            throw e
        } catch (e: Exception) {
            Log.w(TAG, "Error fetching tracks subcollection for doc ${document.id}", e)
            emptyList()
        }
    }

    companion object {
        val TAG: String = FirebaseCloud::class.java.simpleName

        private const val RETRY = "cloud"

        /** Process wide: every [FirebaseCloud] instance shares one run and one verdict. */
        private val scope = CoroutineScope(SupervisorJob() + Dispatchers.Default)
        private val inFlight = MutableStateFlow<Job?>(null)
        private val hasSynced = MutableStateFlow(false)
    }
}
