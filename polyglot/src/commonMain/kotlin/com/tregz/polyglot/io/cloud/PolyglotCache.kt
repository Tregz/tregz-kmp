package com.tregz.polyglot.io.cloud

import dev.gitlive.firebase.Firebase
import dev.gitlive.firebase.auth.auth
import dev.gitlive.firebase.firestore.firestore
import kotlinx.serialization.Serializable

@Serializable
data class PolyglotBundle(
    val version: Int = 1,
    val strings: Map<String, String> = emptyMap()
)

interface PolyglotCache {
    suspend fun retrieve(collectionPath: String, languageCode: String, expectedVersion: Int): Map<String, String>?
    suspend fun upload(collectionPath: String, languageCode: String, bundle: PolyglotBundle)

    companion object {
        val default: PolyglotCache by lazy { PolyglotFirestoreCache() }
    }
}

class PolyglotFirestoreCache : PolyglotCache {
    private suspend fun ensureAuth() {
        try {
            if (Firebase.auth.currentUser == null) {
                Firebase.auth.signInAnonymously()
            }
        } catch (_: Throwable) {
            // Auth might already be active or offline
        }
    }

    override suspend fun retrieve(
        collectionPath: String,
        languageCode: String,
        expectedVersion: Int
    ): Map<String, String>? {
        return try {
            ensureAuth()
            val collection = Firebase.firestore.collection(collectionPath)
            val document = collection.document(languageCode)
            val snapshot = document.get()
            if (!snapshot.exists) return null
            val version = snapshot.get<Int?>("version")
            if (version != expectedVersion) {
                try { document.delete() } catch (_: Throwable) {}
                return null
            }
            val bundle = snapshot.data<PolyglotBundle>()
            bundle.strings
        } catch (_: Throwable) {
            null
        }
    }

    override suspend fun upload(
        collectionPath: String,
        languageCode: String,
        bundle: PolyglotBundle
    ) {
        try {
            ensureAuth()
            val collection = Firebase.firestore.collection(collectionPath)
            val ref = collection.document(languageCode)
            ref.set(bundle)
        } catch (_: Throwable) {
            // Cloud save is best-effort
        }
    }
}
