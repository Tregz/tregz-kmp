//package com.tregz.quiz.shared.ps
//
//import com.tregz.quiz.shared.io.model.Response
//import com.tregz.quiz.shared.io.model.User
//import dev.gitlive.firebase.auth.externals.GoogleAuthProvider
//import dev.gitlive.firebase.auth.externals.getAuth
//import dev.gitlive.firebase.auth.externals.getRedirectResult
//import dev.gitlive.firebase.auth.externals.onAuthStateChanged
//import dev.gitlive.firebase.auth.externals.signInWithRedirect
//import kotlinx.coroutines.MainScope
//import kotlinx.coroutines.channels.awaitClose
//import kotlinx.coroutines.flow.Flow
//import kotlinx.coroutines.flow.callbackFlow
//import kotlinx.coroutines.launch
//import kotlinx.coroutines.suspendCancellableCoroutine
//import kotlin.coroutines.resume
//
///* Trying to get login to work in Facebook's messenger window.
//* Currently, does not retrieve email */
//class MessengerJS : Auth {
//
//    private val file = AuthJS::class.simpleName
//
//    override suspend fun login(context: Any?): Response<User> {
//        val response = suspendCancellableCoroutine { continuation ->
//            signInWithRedirect(getAuth(), GoogleAuthProvider().apply {
//                addScope("email")
//            }).catch { error ->
//                continuation.resume(Response(throwable = error))
//            }.then {
//                continuation.resume(Response(true))
//            }
//        }
//        return suspendCancellableCoroutine { continuation ->
//            if (response.result == true) {
//                MainScope().launch {
//                    user(context).collect {
//                        continuation.resume(Response(it))
//                    }
//                }
//            } else {
//                continuation.resume(Response(throwable = Throwable("User not logged in")))
//            }
//        }
//    }
//
//    override suspend fun user(context: Any?) : Flow<User> = callbackFlow {
//        getRedirectResult(getAuth()).then { response ->
//            val uid = response?.user?.uid
//            logging.log(file, ::user.name, "redirect uid: $uid}")
//            val email = response?.user?.asDynamic()?.email as? String
//            val name = response?.user?.asDynamic()?.displayName as? String
//            if (email != null) trySend(User(email, name, response.user.uid))
//        }.catch { error: dynamic ->
//            logging.log(file, ::user.name, "redirect error: $error")
//        }
//        val unsubscribe = onAuthStateChanged(getAuth()) { user ->
//            user?.uid?.let {
//                val email = user.asDynamic().email as? String
//                val name = user.asDynamic().displayName as? String
//                logging.log(file, ::user.name, "uid: $it email: $email")
//                trySend(User(email, name, it))
//            }
//        }
//        awaitClose { unsubscribe() }
//    }
//}