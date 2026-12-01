package com.tregz.quiz.shared.di

import com.tregz.quiz.compose.io.Response
import com.tregz.quiz.compose.io.model.User
import dev.gitlive.firebase.Firebase
import dev.gitlive.firebase.auth.auth
import dev.gitlive.firebase.auth.externals.GoogleAuthProvider
import dev.gitlive.firebase.auth.externals.getAuth
import dev.gitlive.firebase.auth.externals.onAuthStateChanged
import dev.gitlive.firebase.auth.externals.signInWithPopup
import kotlinx.coroutines.channels.awaitClose
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.callbackFlow
import kotlinx.coroutines.suspendCancellableCoroutine
import kotlin.coroutines.resume

class AuthJS : Auth {

    private val file = AuthJS::class.simpleName

    override suspend fun login(context: Any?): Response<User> {
        return suspendCancellableCoroutine { continuation ->
            signInWithPopup(getAuth(), GoogleAuthProvider().apply {
                addScope("email")
            }).then { credential ->
                // The popup replaces the anonymous session: the Firestore rules need the new uid.
                val user = User(
                    credential.user.email,
                    credential.user.displayName,
                    credential.user.uid).apply { id = credential.user.uid }
                if (continuation.isActive) continuation.resume(Response(user))
            }.catch { error ->
                if (continuation.isActive) continuation.resume(Response(throwable = error))
            }
        }
    }

    override suspend fun logout(context: Any?) {
        Firebase.auth.signOut()
    }

    override suspend fun user(context: Any?) : Flow<User> = callbackFlow {
        val unsubscribe = onAuthStateChanged(getAuth()) { user ->
            user?.uid?.let {
                //logging.log(file, ::user.name, "uid: $it email: ${user.email}")
                trySend(User(user.email, user.displayName, it))
            }
        }
        awaitClose { unsubscribe() }
    }
}

actual val auth: Auth = AuthJS()