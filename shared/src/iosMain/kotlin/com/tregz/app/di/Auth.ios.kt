package com.tregz.app.di

import com.tregz.reusable.er.Response
import com.tregz.reusable.er.User
import kotlinx.coroutines.MainScope
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.flow
import kotlinx.coroutines.launch
import kotlinx.coroutines.suspendCancellableCoroutine

class AuthIOS : Auth {

    override suspend fun login(context: Any?): Response<User> {
        // TODO handle error thrown by iOS
//        if (Bridge.user.value.id == null)
//            Bridge.google?.login()
//        else
//            Bridge.google?.logout()
        return suspendCancellableCoroutine { continuation ->
            MainScope().launch {
//                Bridge.user.collect {
//                    console.log("AuthIOS", ::login.name, "user: ${it.name}")
//                    continuation.resume(Response(it))
//                }
            }
        }
    }

    override suspend fun user(context: Any?) : Flow<User> = flow {
        // TODO not getting currently logged user
//        emit(Bridge.user.value)
    }
}

actual val auth: Auth = AuthIOS()