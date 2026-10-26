package com.tregz.quiz.shared.io.cloud

import com.tregz.quiz.shared.di.logging
import com.tregz.quiz.compose.io.cloud.CloudInterpret
import com.tregz.quiz.compose.di.language
import com.tregz.quiz.compose.ai.Strings
import dev.gitlive.firebase.Firebase
import dev.gitlive.firebase.firestore.firestore
import kotlinx.coroutines.CancellationException

class CloudLocalize : CloudInterpret {
    private val file = CloudLocalize::class.simpleName

    override suspend fun retrieve() : Strings? {
        try {
            ensureSignedIn(file)
            val collection = Firebase.firestore.collection("strings")
            val document = collection.document(language.code)
            val snapshot = document.get()

            if (!snapshot.exists) return null
            val version = runCatching { snapshot.get<Int?>("version") }.getOrNull()
            if (version != Strings.VERSION_INT) {
                // The document is shared by every app version: never delete it from the client,
                // otherwise two versions would keep erasing each other's cache.
                logging.debug(file, ::retrieve.name, "Skip strings of version $version")
                return null
            }
            return snapshot.data<Strings>()
        } catch (ex: CancellationException) {
            throw ex
        } catch (ex: Exception) {
            logging.debug(file, ::retrieve.name, ex.message)
            return null
        }
    }

    override suspend fun upload(data: Strings) {
        try {
            ensureSignedIn(file)
            val collection = Firebase.firestore.collection("strings")
            val ref = collection.document(language.code)
            // A newer app version already published its strings: do not overwrite them with older ones.
            val stored = runCatching { ref.get().get<Int?>("version") }.getOrNull()
            if (stored != null && stored > Strings.VERSION_INT) {
                logging.debug(file, ::upload.name, "Keep strings of newer version $stored")
                return
            }
            // A single merged write replaces the former check-then-write race.
            ref.set(data, merge = true)
        } catch (ex: CancellationException) {
            throw ex
        } catch (ex: Exception) {
            logging.debug(file, ::upload.name, ex.message)
        }
    }
}
