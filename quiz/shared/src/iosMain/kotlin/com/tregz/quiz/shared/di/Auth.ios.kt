package com.tregz.quiz.shared.di

import com.tregz.quiz.shared.io.Bridge
import com.tregz.quiz.compose.io.Response
import com.tregz.quiz.compose.io.model.User
import dev.gitlive.firebase.Firebase
import dev.gitlive.firebase.auth.GoogleAuthProvider
import dev.gitlive.firebase.auth.auth
import kotlinx.coroutines.CancellationException
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.mapNotNull

class AuthIOS : Auth {

    override suspend fun login(context: Any?): Response<User> {
        val provider = Bridge.google
            ?: return Response(exception = Exception("Google Provider not initialized"))
        return try {
            // A null token means the user closed the Google sheet (see GoogleAuth.swift).
            val token = provider.login()
                ?: return Response(exception = Exception("Google Sign In failed"))
            val credential = GoogleAuthProvider.credential(token.id, token.access)
            val response = Firebase.auth.signInWithCredential(credential)
            val uid = response.user?.uid
                ?: return Response(exception = Exception("Firebase sign-in returned no user"))
            Response(User(
                response.user?.email,
                response.user?.displayName,
                uid
            ).apply { id = uid })
        } catch (e: CancellationException) {
            throw e
        } catch (e: Exception) {
            Response(exception = e)
        }
    }

    override suspend fun logout(context: Any?) {
        Bridge.google?.logout()
        Firebase.auth.signOut()
    }

    // Emits on every sign-in and sign-out transition, not only once at startup.
    override suspend fun user(context: Any?): Flow<User> =
        Firebase.auth.authStateChanged.mapNotNull { signed ->
            signed?.let { User(it.email, it.displayName, it.uid) }
        }
}

actual val auth: Auth = AuthIOS()
