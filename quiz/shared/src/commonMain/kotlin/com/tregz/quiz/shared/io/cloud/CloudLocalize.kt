package com.tregz.quiz.shared.io.cloud

import com.tregz.quiz.shared.di.logging
import com.tregz.quiz.compose.io.cloud.CloudInterpret
import com.tregz.quiz.compose.di.language
import com.tregz.quiz.compose.ai.Strings
import dev.gitlive.firebase.Firebase
import dev.gitlive.firebase.auth.auth
import dev.gitlive.firebase.firestore.firestore

class CloudLocalize : CloudInterpret {
    private val file = CloudLocalize::class.simpleName

    override suspend fun retrieve() : Strings? {
        if (Firebase.auth.currentUser == null) Firebase.auth.signInAnonymously()
        val collection = Firebase.firestore.collection("strings")
        val document = collection.document(language.code)
        val snapshot = document.get()

        if (!snapshot.exists) return null
        val version = snapshot.get<Int?>("version")
        if (version != Strings.VERSION_INT) {
            logging.debug(file, ::retrieve.name, "Delete outdated strings")
            document.delete()
            return null
        }

        var data: Strings? = null
        try {
            data = snapshot.data<Strings>()
        } catch (ex: Exception) {
            logging.debug(file, ::retrieve.name, ex.message)
        }
        return data
    }

    override suspend fun upload(data: Strings) {
        if (Firebase.auth.currentUser == null) Firebase.auth.signInAnonymously()
        val collection = Firebase.firestore.collection("strings")
        val ref = collection.document(language.code)
        val document = ref.get()
        if (!document.exists)
            ref.set(data)
        else
            ref.update(data)
    }
}