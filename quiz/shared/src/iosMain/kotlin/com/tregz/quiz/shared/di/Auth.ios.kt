package com.tregz.quiz.shared.di

import com.tregz.quiz.shared.io.Bridge
import com.tregz.quiz.compose.io.Response
import com.tregz.quiz.compose.io.model.User
import dev.gitlive.firebase.Firebase
import dev.gitlive.firebase.auth.GoogleAuthProvider
import dev.gitlive.firebase.auth.auth
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.flow

class AuthIOS : Auth {

    override suspend fun login(context: Any?): Response<User> {
        val provider = Bridge.google
            ?: return Response(exception = Exception("Google Provider not initialized"))
        val token = provider.login()
            ?: return Response(exception = Exception("Google Sign In failed"))
        return try {
            val credential = GoogleAuthProvider.credential(token.id, token.access)
            val response = Firebase.auth.signInWithCredential(credential)
            Response(User(
                response.user?.email,
                response.user?.displayName,
                response.user?.uid
            ))
        } catch (e: Exception) {
            Response(exception = e)
        }
    }

    override suspend fun logout(context: Any?) {
        Bridge.google?.logout()
        Firebase.auth.signOut()
    }

    override suspend fun user(context: Any?): Flow<User> = flow {
        Firebase.auth.currentUser?.let {
            emit(User(it.email, it.displayName, it.uid))
        }
    }
}

actual val auth: Auth = AuthIOS()