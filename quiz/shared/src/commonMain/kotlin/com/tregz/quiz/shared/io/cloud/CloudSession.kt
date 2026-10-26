package com.tregz.quiz.shared.io.cloud

import com.tregz.quiz.shared.di.logging
import dev.gitlive.firebase.Firebase
import dev.gitlive.firebase.auth.auth
import kotlinx.coroutines.CancellationException
import kotlinx.coroutines.TimeoutCancellationException
import kotlinx.coroutines.withTimeout

private const val SIGN_IN_TIMEOUT_MS = 15_000L

/**
 * Makes sure a Firebase user exists before a Firestore call, without ever throwing to the caller
 * (other than for coroutine cancellation). A failure or timeout is logged; the Firestore call that
 * follows then fails on its own and is handled by the caller's own error path.
 */
internal suspend fun ensureSignedIn(file: String?) {
    try {
        if (Firebase.auth.currentUser == null)
            withTimeout(SIGN_IN_TIMEOUT_MS) { Firebase.auth.signInAnonymously() }
    } catch (ex: TimeoutCancellationException) {
        logging.debug(file, "ensureSignedIn", "Timeout: ${ex.message}")
    } catch (ex: CancellationException) {
        throw ex
    } catch (ex: Exception) {
        logging.debug(file, "ensureSignedIn", ex.message)
    }
}
