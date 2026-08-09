package com.tregz.tremenz.er

import android.content.Context
import androidx.lifecycle.MutableLiveData
//import coil3.annotation.ExperimentalCoilApi
import coil3.imageLoader
import coil3.request.CachePolicy
import coil3.request.ImageRequest
import coil3.toBitmap
import com.google.firebase.Firebase
import com.google.firebase.storage.storage
import com.tregz.tremenz.R
import com.tregz.tremenz.io.firebase.DataCloud

object DataArrays {

    val APERO = DataModels.Section(
        DataCloud.Path.APERO.toString(),
        R.drawable.ic_wine)
    val BISTRO = DataModels.Section(
        DataCloud.Path.BISTRO.toString(),
        R.drawable.ic_beer)
    val CLUB = DataModels.Section(
        DataCloud.Path.CLUB.toString(),
        R.drawable.ic_cocktail)

    val ITEMS: MutableList<DataModels> = emptyList<DataModels>().toMutableList()

    val LIVE = MutableLiveData<List<DataModels>>()

    fun clear() {
        ITEMS.clear()
        ITEMS.addAll(listOf(APERO, BISTRO, CLUB))
    }

    fun add(context: Context, audio: DataModels.Audio?, video: DataModels.Video) {
        val path = "${video.path}/ps_${video.name}.jpg"
        Firebase.storage.reference.child(path).downloadUrl.addOnSuccessListener { uri ->

            // Preload images
//            @OptIn(ExperimentalCoilApi::class)
            val request = ImageRequest.Builder(context)
                .data(uri)
                // Skips the decode step to save memory
//                .decoderFactory(BlackholeDecoder.Factory())
                // Optional: ensure it's not written to memory cache (redundant with BlackholeDecoder)
                .memoryCachePolicy(CachePolicy.DISABLED)
//                .memoryCachePolicy(CachePolicy.ENABLED)
//                .diskCachePolicy(CachePolicy.ENABLED)
                .listener(onSuccess = { request, result ->
                    val bitmap = result.image.toBitmap()
                    audio?.bitmap = bitmap
                    video.bitmap = bitmap

                    // Image now preloaded
                    if (uri != null) {
                        audio?.poster = uri
                        video.poster = uri
                    }
                    if (audio != null) {
                        ITEMS.add(audio)
                    }
                    ITEMS.add(video)
                    LIVE.postValue(ITEMS.toList())
                }).build()
            context.imageLoader.enqueue(request)
        }
    }
}