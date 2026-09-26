package com.tregz.tremenz.io.cloud

import com.tregz.tremenz.io.model.ModelData
import com.tregz.tremenz.io.model.ModelRepository
import kotlinx.coroutines.MainScope
import kotlinx.coroutines.await
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch

actual class CloudSource actual constructor() {

    actual fun sync() {
        MainScope().launch {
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
                if (firebase == null) {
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
                    (auth.signInAnonymously().unsafeCast<kotlin.js.Promise<dynamic>>()).await()
                    console.log("Firebase signed in anonymously successfully.")
                } catch (e: Throwable) {
                    console.error("Firebase anonymous sign-in failed", e)
                }

                val db = firebase.firestore()
                val storage = firebase.storage()

                if (ModelRepository.ITEMS.isEmpty()) {
                    ModelRepository.ITEMS.addAll(listOf(ModelRepository.APERO, ModelRepository.BISTRO, ModelRepository.CLUB))
                }

                addVideos(db, storage, CloudPath.APERO.lowercase())
                addVideos(db, storage, CloudPath.BISTRO.lowercase())
                addVideos(db, storage, CloudPath.CLUB.lowercase())
            } catch (e: Throwable) {
                console.error("Error in CloudSource.sync", e)
            }
        }
    }

    private suspend fun addVideos(db: dynamic, storage: dynamic, path: String) {
        try {
            console.log("Fetching collection '$path'...")
            val snapshot = (db.collection(path).get().unsafeCast<kotlin.js.Promise<dynamic>>()).await()
            val docs = snapshot.docs
            val length = docs.length as Int
            console.log("Collection '$path' returned $length documents.")

            for (i in 0 until length) {
                val doc = docs[i]
                val data = doc.data()
                val id = doc.id as String
                val name = (data.name as? String) ?: ""
                val type = (data.type as? String) ?: ""
                val yearAny = data.year
                val year = if (yearAny != null) yearAny.toString().toLong() else 0L

                val sono = data.sono as? String
                val audio = if (sono != null && (sono.contains("mixcloud") || sono.contains("soundcloud"))) {
                    ModelData.Audio(
                        id = id,
                        name = name,
                        path = path,
                        sono = sono,
                        type = type,
                        year = year
                    )
                } else null

                val video = ModelData.Video(
                    id = id,
                    host = data.host as? String,
                    name = name,
                    path = path,
                    type = type,
                    year = year
                )

                try {
                    val subSnapshot = (doc.ref.collection("list").get().unsafeCast<kotlin.js.Promise<dynamic>>()).await()
                    val listDocs = subSnapshot.docs
                    val listLength = listDocs.length as Int
                    for (j in 0 until listLength) {
                        val item = listDocs[j]
                        val itemData = item.data()
                        val track = ModelData.Track(
                            id = item.id as String,
                            artist = (itemData.artist as? String) ?: "Undefined artist",
                            cut = itemData.cut as? String,
                            edition = itemData.edition as? String,
                            featuring = itemData.featuring as? String,
                            mix = itemData.mix as? String,
                            title = (itemData.title as? String) ?: "Undefined title"
                        )
                        audio?.list?.add(track)
                        video.list.add(track)
                    }
                } catch (e: Throwable) {
                    console.error("Error fetching tracks subcollection for doc $id", e)
                }

                // Resolve poster URL from Firebase Storage
                var posterUrl: String? = null
                if (storage != null && name.isNotBlank()) {
                    try {
                        val posterPath = "$path/ps_$name.jpg"
                        val ref = storage.ref(posterPath)
                        val urlPromise = ref.getDownloadURL().unsafeCast<kotlin.js.Promise<String>>()
                        posterUrl = urlPromise.await()
                        console.log("Resolved poster URL for $posterPath: $posterUrl")
                    } catch (e: Throwable) {
                        console.warn("Storage getDownloadURL failed for $path/ps_$name.jpg", e)
                        posterUrl = null
                    }
                }

                ModelRepository.add(audio, video, posterUrl)
            }
        } catch (e: Throwable) {
            console.error("Error fetching collection $path", e)
        }
    }
}
