package com.tregz.quiz.shared.io.cloud

import com.tregz.quiz.shared.di.auth
import com.tregz.quiz.shared.di.logging
import com.tregz.quiz.shared.io.model.retrieve
import com.tregz.quiz.compose.io.cloud.CloudAccount
import com.tregz.quiz.compose.di.console
import com.tregz.quiz.compose.io.model.User
import dev.gitlive.firebase.Firebase
import dev.gitlive.firebase.auth.auth
import dev.gitlive.firebase.firestore.Direction
import dev.gitlive.firebase.firestore.firestore
import kotlinx.coroutines.CancellationException
import kotlinx.coroutines.delay

class CloudMember : CloudAccount {
    private val file = CloudMember::class.simpleName

    override fun current() : User {
        return try {
            val user = Firebase.auth.currentUser
            User(user?.email, user?.displayName, user?.uid)
        } catch (ex: Exception) {
            logging.debug(file, ::current.name, ex.message)
            User(null, null, null)
        }
    }

    override suspend fun observe(
        context: Any?,
        current: User,
        onAuthStateChanged: (User) -> Unit
    ) {
        var attempt = 0
        while (attempt < MAX_OBSERVE_ATTEMPTS) {
            try {
                auth.user(context).collect { signed ->
                    // A failure on one emission must not end the subscription.
                    try {
                        // The Firebase uid is the single source of identity; the caller's user is not mutated.
                        onAuthStateChanged(sync(signed))
                    } catch (ex: CancellationException) {
                        throw ex
                    } catch (ex: Exception) {
                        logging.debug(file, ::observe.name, ex.message)
                    }
                }
                return
            } catch (ex: CancellationException) {
                throw ex
            } catch (ex: Exception) {
                logging.debug(file, ::observe.name, ex.message)
                delay(OBSERVE_BACKOFF_MS shl attempt)
                attempt++
            }
        }
    }

    override suspend fun players(id: String) : List<User> {
        return try {
            ensureSignedIn(file)
            val collection = Firebase.firestore.collection("users")
            val field = "quizzes.$id"
            val snapshots = collection
                .where { field greaterThanOrEqualTo 0 }
                .orderBy(field, Direction.DESCENDING)
                .limit(4)
                .get().documents
            // One malformed document must not hide the other players.
            snapshots.mapNotNull { document ->
                runCatching { document.data<User>().also { it.id = document.id } }.getOrNull()
            }.sortedByDescending { it.board(id).points }
        } catch (ex: CancellationException) {
            throw ex
        } catch (ex: Exception) {
            logging.debug(file, ::players.name, ex.message)
            emptyList()
        }
    }

    override suspend fun retrieve(context: Any?, onAuthFailure: (String) -> Unit) : User {
        console.log(file, ::retrieve.name, "Email: ${Firebase.auth.currentUser?.email}")

        if (Firebase.auth.currentUser?.email == null) {
            try {
                val response = auth.login(context)
                response.result?.let { user ->
                    logging.debug(file, ::retrieve.name, "User: ${user.email}")
                    return sync(user)
                } ?: run {
                    logging.debug(file, ::retrieve.name, response.throwable?.message)
                }
            } catch (ex: CancellationException) {
                throw ex
            } catch (ex: Throwable) {
                logging.debug(file, ::retrieve.name, ex.message)
                ex.message?.let { onAuthFailure(it) }
            }
        } else {
            auth.logout(context)
        }

        val signed = Firebase.auth.currentUser
        return User(signed?.email, signed?.displayName, signed?.uid).apply {
            id = signed?.uid
        }
    }

    /**
     * Loads, migrates or creates the document of [user]. The document id is always the Firebase
     * uid, which is what the Firestore rules require for create and update.
     */
    private suspend fun sync(user: User) : User {
        val uid = user.uid ?: return user
        val collection = Firebase.firestore.collection("users")

        val own = collection.document(uid).get()
        if (own.exists) return user.retrieve(collection, own)

        // Documents created by older versions have a random id: copy them under the uid.
        val legacy = collection.where { "uid".equalTo(uid) }.get().documents.firstOrNull()
            ?: user.email?.takeIf { it.isNotEmpty() }?.let { email ->
                collection.where { "email".equalTo(email) }.get().documents.firstOrNull()
            }
        logging.debug(file, ::sync.name, "legacy: ${legacy != null}")
        legacy?.let { document ->
            val data = runCatching { document.data<User>() }.getOrNull()
            if (data != null) {
                data.uid = uid
                collection.document(uid).set(data)
                data.id = uid
                return data
            }
        }

        // Anonymous sessions have no email and no stored profile.
        if (user.email?.isEmpty() != false) return user
        user.id = uid
        collection.document(uid).set(user)
        return user
    }

    override suspend fun upload(user: User) {
        logging.debug(file, "upload", "Should update user ${user.id}")
        val uid = Firebase.auth.currentUser?.uid
        // Only a user loaded through sync() (id == uid) is written back, never a placeholder profile.
        if (uid == null || user.id != uid || user.email.isNullOrEmpty()) return
        try {
            user.uid = uid
            Firebase.firestore.collection("users").document(uid).set(user, merge = true)
        } catch (ex: CancellationException) {
            throw ex
        } catch (ex: Exception) {
            logging.debug(file, ::upload.name, ex.message)
        }
    }

    private companion object {
        const val MAX_OBSERVE_ATTEMPTS = 5
        const val OBSERVE_BACKOFF_MS = 1_000L
    }
}
