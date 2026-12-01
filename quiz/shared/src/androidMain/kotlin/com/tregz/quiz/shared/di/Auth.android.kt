package com.tregz.quiz.shared.di

import android.content.Context
import androidx.credentials.CredentialManager
import androidx.credentials.CredentialOption
import androidx.credentials.GetCredentialRequest
import androidx.credentials.exceptions.GetCredentialException
import com.google.android.libraries.identity.googleid.GetGoogleIdOption
import com.google.android.libraries.identity.googleid.GetSignInWithGoogleOption
import com.google.android.libraries.identity.googleid.GoogleIdTokenCredential
import com.tregz.quiz.shared.di.Config.OAUTH_CLIENT_ID
import com.tregz.quiz.compose.io.Response
import com.tregz.quiz.compose.io.model.User
import dev.gitlive.firebase.Firebase
import dev.gitlive.firebase.auth.GoogleAuthProvider
import dev.gitlive.firebase.auth.auth
import kotlinx.coroutines.CancellationException
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.flow

class AuthAndroid : Auth {
    private val file = AuthAndroid::class.simpleName

    override suspend fun login(context: Any?): Response<User> {
        val option = GetSignInWithGoogleOption.Builder(OAUTH_CLIENT_ID).build()
        return sign(context, option)
    }

    override suspend fun logout(context: Any?) {
        Firebase.auth.signOut()
    }

    private suspend fun sign(context: Any?, option: CredentialOption) : Response<User> {
        val ctx = (context as? Context) ?: return Response(exception = Exception("Invalid Context"))
        try {
            val request = GetCredentialRequest.Builder().addCredentialOption(option).build()
            val manager = CredentialManager.create(ctx)
            val data = manager.getCredential(ctx, request).credential.data
            val credential = GoogleIdTokenCredential.createFrom(data)
            val result = Firebase.auth.signInWithCredential(GoogleAuthProvider.credential(
                credential.idToken,
                null
            ))
            // The Firebase uid (not the Google account id) is what the Firestore rules compare.
            val uid = result.user?.uid
                ?: return Response(exception = Exception("Firebase sign-in returned no user"))
            return Response(User(
                credential.email,
                credential.displayName,
                uid
            ).apply {
                this.id = uid
            })
        } catch (ex: CancellationException) {
            throw ex
        } catch (ex: GetCredentialException) {
            val message = "type=${ex.type} message=${ex.message}"
            logging.debug(file, ::login.name, message)
            return Response(exception = ex)
        } catch (ex: Exception) {
            // Token parsing and Firebase auth failures must not escape to the caller.
            logging.debug(file, ::login.name, ex.message)
            return Response(exception = ex)
        }
    }

    override suspend fun user(context: Any?): Flow<User> = flow {
        // Already signed in: no Credential Manager UI at startup.
        Firebase.auth.currentUser?.let { signed ->
            if (signed.email != null) {
                emit(User(signed.email, signed.displayName, signed.uid).apply { id = signed.uid })
                return@flow
            }
        }
        // Silent sign-in with an account the user already authorised; never opens the account chooser.
        sign(context, GetGoogleIdOption.Builder()
            .setFilterByAuthorizedAccounts(true)
            .setAutoSelectEnabled(true)
            .setServerClientId(OAUTH_CLIENT_ID)
            .build()).result?.let { emit(it) }
    }
}

actual val auth: Auth = AuthAndroid()