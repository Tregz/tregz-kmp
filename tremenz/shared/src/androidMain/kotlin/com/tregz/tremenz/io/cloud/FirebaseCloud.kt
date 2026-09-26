package com.tregz.tremenz.io.cloud

import android.util.Log
import com.google.firebase.Firebase
import com.google.firebase.firestore.CollectionReference
import com.google.firebase.firestore.Source
import com.google.firebase.firestore.firestore
import com.google.firebase.storage.storage
import com.tregz.tremenz.io.model.ModelData
import com.tregz.tremenz.io.model.ModelRepository
import kotlinx.coroutines.MainScope
import kotlinx.coroutines.launch
import kotlinx.coroutines.tasks.await

class FirebaseCloud {

    private val db = Firebase.firestore

    fun sync() {

        // TODO improve sync logic
//        ModelRepository.clear()
        if (!ModelRepository.ITEMS.isEmpty()) return
        ModelRepository.ITEMS.addAll(listOf(ModelRepository.APERO, ModelRepository.BISTRO, ModelRepository.CLUB))

        addVideos(CloudPath.APERO.lowercase())
        addVideos(CloudPath.BISTRO.lowercase())
        addVideos(CloudPath.CLUB.lowercase())
    }

    private fun addVideos(path: String) {
        MainScope().launch {
            getVideos(path)?.let { list ->
                for (item in list)
                    add(item.first, item.second)
            }
        }
    }

    /**
     * Resolves the poster from cloud storage before handing the pair to the repository. The items
     * are published either way — a missing poster must not hide a playlist.
     */
    private fun add(audio: ModelData.Audio?, video: ModelData.Video) {
        val path = "${video.path}/ps_${video.name}.jpg"
        Firebase.storage.reference.child(path).downloadUrl
            .addOnSuccessListener { uri -> ModelRepository.add(audio, video, uri.toString()) }
            .addOnFailureListener { ModelRepository.add(audio, video, null) }
    }

    suspend fun getVideos(
        path: String
    ) : List<Pair<ModelData.Audio?, ModelData.Video>>? {
        return try {
            Log.d(TAG, "Fetching collection '$path'...")
            val result = db.collection(path).get().await()
            Log.d(TAG, "Collection '$path' returned ${result.size()} documents")
            val list = mutableListOf<Pair<ModelData.Audio?, ModelData.Video>>()
            for (document in result) {
                Log.d(TAG, "Document id=${document.id}, data=${document.data}")
                val name = document.data["name"] as? String ?: ""
                val sono = document.data["sono"] as? String
                val type = document.data["type"] as? String ?: ""
                val year = (document.data["year"] as? Long) ?: 0L
                val audio = if (sono != null && (sono.contains("mixcloud") || sono.contains("soundcloud"))) ModelData.Audio(
                    id = document.id,
                    name = name,
                    path = path,
                    sono = document.data["sono"] as? String,
                    type = type,
                    year = year) else null
                val video = ModelData.Video(
                    id = document.id,
                    host = document.data["host"] as? String,
                    name = name,
                    path = path,
                    type = type,
                    year = year)

                try {
                    val subCollection = document.reference.collection("list").get().await()
                    Log.d(TAG, "Subcollection 'list' for ${document.id} returned ${subCollection.size()} items")
                    for (item in subCollection) {
                        val track = ModelData.Track(
                            id = item.id,
                            artist = item.data["artist"] as? String ?: "Undefined artist",
                            cut = item.data["cut"] as? String,
                            edition = item.data["edition"] as? String,
                            featuring = item.data["featuring"] as? String,
                            mix = item.data["mix"] as? String,
                            title = item.data["title"] as? String ?: "Undefined title")
                        audio?.list?.add(track)
                        video.list.add(track)
                    }
                } catch (e: Exception) {
                    Log.w(TAG, "Error fetching tracks subcollection for doc ${document.id}", e)
                }

                list.add(Pair(audio, video))
            }
            Log.d(TAG, "Total pairs created for '$path': ${list.size}")
            list
        } catch (exception: Exception) {
            Log.e(TAG, "Error fetching collection '$path': ${exception.message}", exception)
            null
        }
    }

    suspend fun getVideosFromServer(
        path: String
    ) : List<Pair<ModelData.Audio?, ModelData.Video>>? {
        return try {
            Log.d(TAG, "Fetching collection '$path' FROM SERVER...")
            val result = db.collection(path).get(Source.SERVER).await()
            Log.d(TAG, "Collection '$path' FROM SERVER returned ${result.size()} documents")
            val list = mutableListOf<Pair<ModelData.Audio?, ModelData.Video>>()
            for (document in result) {
                Log.d(TAG, "Server Document id=${document.id}, data=${document.data}")
                val name = document.data["name"] as? String ?: ""
                val sono = document.data["sono"] as? String
                val type = document.data["type"] as? String ?: ""
                val year = (document.data["year"] as? Long) ?: 0L
                val audio = if (sono != null && (sono.contains("mixcloud") || sono.contains("soundcloud"))) ModelData.Audio(
                    id = document.id,
                    name = name,
                    path = path,
                    sono = document.data["sono"] as? String,
                    type = type,
                    year = year) else null
                val video = ModelData.Video(
                    id = document.id,
                    host = document.data["host"] as? String,
                    name = name,
                    path = path,
                    type = type,
                    year = year)

                try {
                    val subCollection = document.reference.collection("list").get(Source.SERVER).await()
                    Log.d(TAG, "Subcollection 'list' FROM SERVER for ${document.id} returned ${subCollection.size()} items")
                    for (item in subCollection) {
                        val track = ModelData.Track(
                            id = item.id,
                            artist = item.data["artist"] as? String ?: "Undefined artist",
                            cut = item.data["cut"] as? String,
                            edition = item.data["edition"] as? String,
                            featuring = item.data["featuring"] as? String,
                            mix = item.data["mix"] as? String,
                            title = item.data["title"] as? String ?: "Undefined title")
                        audio?.list?.add(track)
                        video.list.add(track)
                    }
                } catch (e: Exception) {
                    Log.w(TAG, "Error fetching tracks subcollection FROM SERVER for doc ${document.id}", e)
                }

                list.add(Pair(audio, video))
            }
            Log.d(TAG, "Total server pairs created for '$path': ${list.size}")
            list
        } catch (exception: Exception) {
            Log.e(TAG, "Error fetching collection '$path' FROM SERVER: ${exception.message}", exception)
            null
        }
    }

    // Edit firestore utility
    @Suppress("unused")
    private fun copy(
        path: String,
        newId: String,
        listId: String,
        artist: String,
        cut: String?,
        edition: String?,
        ft: String?,
        mix: String?,
        title: String
    ) {
        val copy = hashMapOf("artist" to artist, "title" to title)
        if (cut != null) copy["cut"] = cut
        if (edition != null) copy["edition"] = edition
        if (ft != null) copy["featuring"] = ft
        if (mix != null) copy["mix"] = mix
        val list = list(path, newId)
        with(list.document(listId).set(copy)) {
            addOnSuccessListener { Log.d(TAG, "DocumentSnapshot successfully written!") }
            addOnFailureListener { e -> Log.w(TAG, "Error writing document", e) }
        }
    }

    private fun list(collectionPath: String, documentPath: String) : CollectionReference {
        val document = db.collection(collectionPath).document(documentPath)
        return document.collection("list")
    }

    companion object {
        val TAG: String = FirebaseCloud::class.java.simpleName
        private const val ERROR_GETTING_DOCUMENT = "Error getting documents."
    }
}