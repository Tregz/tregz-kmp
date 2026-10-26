package com.tregz.tremenz.io.cloud

import com.tregz.tremenz.io.model.ModelRepository
import com.tregz.tremenz.io.model.ModelStatus
import com.tregz.tremenz.io.model.parseMixDocument
import kotlin.js.Promise
import kotlinx.coroutines.CancellationException
import kotlinx.coroutines.Job
import kotlinx.coroutines.MainScope
import kotlinx.coroutines.await
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch

/** The run in flight, if any, and whether a run has already read every collection. Single threaded. */
private var inFlight: Job? = null
private var hasSynced = false

actual class CloudSource actual constructor() {

    actual fun sync(): Job {
        ModelRepository.registerRetry("cloud") { CloudSource().sync() }
        inFlight?.takeIf { it.isActive }?.let { return it }
        if (hasSynced) return Job().also { it.complete() }
        ModelRepository.reportMixes(ModelStatus.LOADING)
        val job = MainScope().launch {
            var isComplete = false
            try {
                // Wait until Firebase SDKs (app, auth, firestore, storage) are loaded from index.html
                var attempts = 0
                while (attempts < 50 && (
                    js("typeof window.firebase") == "undefined" ||
                    js("typeof window.firebase.auth") == "undefined" ||
                    js("typeof window.firebase.firestore") == "undefined" ||
                    js("typeof window.firebase.storage") == "undefined"
                )) {
                    delay(100)
                    attempts++
                }

                val firebase: dynamic = js("window.firebase")
                if (firebase == null || js("typeof window.firebase.firestore") == "undefined") {
                    console.error("Firebase JS SDK not found on window")
                    return@launch
                }

                if (firebase.apps.length == 0) {
                    val config: dynamic = js("({})")
                    config.apiKey = "AIzaSyDkUDGgSC-w-xe3PwwjiOXV2XedYpdVX6E"
                    config.authDomain = "tremenz.firebaseapp.com"
                    config.projectId = "tremenz"
                    config.storageBucket = "tremenz.appspot.com"
                    config.messagingSenderId = "32234575730"
                    config.appId = "1:32234575730:web:cf0d2cf2abdced1352afeb"
                    firebase.initializeApp(config)
                }

                // Anonymous sign-in is required by Firestore and Storage security rules
                try {
                    console.log("Firebase signing in anonymously...")
                    val auth = firebase.auth()
                    (auth.signInAnonymously().unsafeCast<Promise<dynamic>>()).await()
                    console.log("Firebase signed in anonymously successfully.")
                } catch (e: Throwable) {
                    console.error("Firebase anonymous sign-in failed", e)
                }

                val db = firebase.firestore()
                val storage = firebase.storage()

                // Every collection is attempted; the run is complete only when all of them were read.
                isComplete = true
                for (path in CloudPath.entries.map { it.lowercase() }) {
                    if (!addVideos(db, storage, path)) isComplete = false
                }
            } catch (e: CancellationException) {
                throw e
            } catch (e: Throwable) {
                console.error("Error in CloudSource.sync", e)
            } finally {
                if (isComplete) hasSynced = true else ModelRepository.reportMixes(ModelStatus.FAILED)
            }
        }
        inFlight = job
        return job
    }

    /** False when the collection could not be read; a document that cannot be mapped is skipped. */
    private suspend fun addVideos(db: dynamic, storage: dynamic, path: String): Boolean {
        try {
            console.log("Fetching collection '$path'...")
            val snapshot = (db.collection(path).get().unsafeCast<Promise<dynamic>>()).await()
            val docs = snapshot.docs
            val length = docs.length as Int
            console.log("Collection '$path' returned $length documents.")

            for (i in 0 until length) {
                val doc = docs[i]
                val id = doc.id as String
                val tracks = mutableListOf<String>()
                try {
                    val subSnapshot = (doc.ref.collection("list").get().unsafeCast<Promise<dynamic>>()).await()
                    val listDocs = subSnapshot.docs
                    val listLength = listDocs.length as Int
                    for (j in 0 until listLength) {
                        val item = listDocs[j]
                        tracks.add(trackJson(item.id as String, item.data()))
                    }
                } catch (e: Throwable) {
                    console.error("Error fetching tracks subcollection for doc $id", e)
                }
                val (audio, video) = parseMixDocument(id, path, JSON.stringify(doc.data()), tracks)
                    ?: run {
                        console.warn("Skipping malformed document $id of '$path'")
                        continue
                    }
                val name = video.name

                // Resolve poster URL from Firebase Storage
                var posterUrl: String? = null
                if (storage != null && name.isNotBlank()) {
                    try {
                        val posterPath = "$path/ps_$name.jpg"
                        val ref = storage.ref(posterPath)
                        val urlPromise = ref.getDownloadURL().unsafeCast<Promise<String>>()
                        posterUrl = urlPromise.await()
                        console.log("Resolved poster URL for $posterPath: $posterUrl")
                    } catch (e: Throwable) {
                        console.warn("Storage getDownloadURL failed for $path/ps_$name.jpg", e)
                        posterUrl = null
                    }
                }

                ModelRepository.add(audio, video, posterUrl)
            }
            return true
        } catch (e: CancellationException) {
            throw e
        } catch (e: Throwable) {
            console.error("Error fetching collection $path", e)
            return false
        }
    }

    /** A track document as the JSON the shared mapper reads, with the document id as its `id`. */
    private fun trackJson(id: String, data: dynamic): String {
        val json: dynamic = JSON.parse(JSON.stringify(data))
        json.id = id
        return JSON.stringify(json)
    }
}
