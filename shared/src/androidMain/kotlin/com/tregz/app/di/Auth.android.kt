package com.tregz.app.di

import android.content.Context
import androidx.credentials.CredentialManager
import androidx.credentials.CredentialOption
import androidx.credentials.GetCredentialRequest
import androidx.credentials.exceptions.GetCredentialException
import com.google.android.libraries.identity.googleid.GetGoogleIdOption
import com.google.android.libraries.identity.googleid.GetSignInWithGoogleOption
import com.google.android.libraries.identity.googleid.GoogleIdTokenCredential
import com.tregz.app.di.Secrets.Companion.OAUTH_CLIENT_ID
import com.tregz.compose.io.Response
import com.tregz.compose.io.model.User
import dev.gitlive.firebase.Firebase
import dev.gitlive.firebase.auth.GoogleAuthProvider
import dev.gitlive.firebase.auth.auth
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.flow

class AuthAndroid : Auth {
    private val file = AuthAndroid::class.simpleName

    override suspend fun login(context: Any?): Response<User> {
        val id = secrets.getEnv(OAUTH_CLIENT_ID)
        val option = GetSignInWithGoogleOption.Builder(id).build()
        return sign(context, option)
    }

    override suspend fun logout(context: Any?) {
        Firebase.auth.signOut()
    }

    private suspend fun sign(context: Any?, option: CredentialOption) : Response<User> {
        val ctx = (context as? Context) ?: return Response(exception = Exception("Invalid Context"))
        with(ctx) {
            try {
                val request = GetCredentialRequest.Builder().addCredentialOption(option).build()
                val manager = CredentialManager.create(this)
                val data = manager.getCredential(this, request).credential.data
                val credential = GoogleIdTokenCredential.createFrom(data)
                Firebase.auth.signInWithCredential(GoogleAuthProvider.credential(
                        credential.idToken,
                        null
                    )
                )
                return Response(User(
                    credential.email,
                    credential.displayName,
                    credential.uniqueId
                ).apply {
                    this.id = credential.id
                })
            } catch (ex: GetCredentialException) {
                val message = "type=${ex.type} message=${ex.message}"
                logging.debug(file, ::login.name, message)
                return Response(exception = ex)
            }
        }
    }

    override suspend fun user(context: Any?): Flow<User> = flow {
        sign(context, GetGoogleIdOption.Builder()
            .setFilterByAuthorizedAccounts(false)
            .setServerClientId(secrets.getEnv(OAUTH_CLIENT_ID))
            .build()).result?.let { emit(it) }
    }
}

actual val auth: Auth = AuthAndroid()