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
            ensureFirebaseInitialized()
            if (Firebase.auth.currentUser == null) {
                Firebase.auth.signInAnonymously()
            }
        } catch (ex: Throwable) {
            println("[PolyglotCache] Auth warning: ${ex.message}")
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
            if (!snapshot.exists) {
                println("[PolyglotCache] Document '$collectionPath/$languageCode' does not exist")
                return null
            }
            val version = snapshot.get<Int?>("version")
            if (version != expectedVersion) {
                println("[PolyglotCache] Outdated version $version (expected $expectedVersion), invalidating")
                try { document.delete() } catch (_: Throwable) {}
                return null
            }
            val bundle = snapshot.data<PolyglotBundle>()
            println("[PolyglotCache] Retrieved ${bundle.strings.size} strings for '$languageCode'")
            bundle.strings
        } catch (ex: Throwable) {
            println("[PolyglotCache] Error retrieving strings: ${ex.message}")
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
            println("[PolyglotCache] Uploaded ${bundle.strings.size} strings to '$collectionPath/$languageCode'")
        } catch (ex: Throwable) {
            println("[PolyglotCache] Error uploading strings: ${ex.message}")
        }
    }
}
