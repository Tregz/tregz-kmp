package com.tregz.tremenz.io.model

import androidx.lifecycle.MutableLiveData
import com.google.firebase.Firebase
import com.google.firebase.storage.storage
import com.tregz.tremenz.R
import com.tregz.tremenz.io.firebase.FirebaseCloud

object ModelRepository {

    val APERO = ModelData.Section(
        FirebaseCloud.Path.APERO.toString(),
        R.drawable.ic_wine)
    val BISTRO = ModelData.Section(
        FirebaseCloud.Path.BISTRO.toString(),
        R.drawable.ic_beer)
    val CLUB = ModelData.Section(
        FirebaseCloud.Path.CLUB.toString(),
        R.drawable.ic_cocktail)

    val ITEMS: MutableList<ModelData> = emptyList<ModelData>().toMutableList()

    val LIVE = MutableLiveData<List<ModelData>>()

    fun clear() {
        ITEMS.clear()
        ITEMS.addAll(listOf(APERO, BISTRO, CLUB))
    }

    fun add(audio: ModelData.Audio?, video: ModelData.Video) {
        val path = "${video.path}/ps_${video.name}.jpg"
        Firebase.storage.reference.child(path).downloadUrl.addOnSuccessListener { uri ->
            val posterUrl = uri.toString()
            audio?.posterUrl = posterUrl
            video.posterUrl = posterUrl

            if (audio != null) {
                ITEMS.add(audio)
            }
            ITEMS.add(video)
            LIVE.postValue(ITEMS.toList())
        }.addOnFailureListener {
            // Still add items even if poster fails to load
            if (audio != null) {
                ITEMS.add(audio)
            }
            ITEMS.add(video)
            LIVE.postValue(ITEMS.toList())
        }
    }
}
