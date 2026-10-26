package com.tregz.quiz.shared.io.model

import com.tregz.quiz.shared.di.logging
import com.tregz.quiz.compose.io.model.User
import dev.gitlive.firebase.firestore.CollectionReference
import dev.gitlive.firebase.firestore.DocumentSnapshot
import kotlinx.coroutines.CancellationException

suspend fun User.retrieve(
    collection: CollectionReference,
    document: DocumentSnapshot
) : User {
    var data = document.data<User>()
    data.id = document.id

    if (uid != data.uid) {
        logging.debug(User::class.simpleName, ::retrieve.name, "Update uid: $uid")
        // Denied by the rules when the stored uid is foreign; the local copy is still usable.
        try {
            collection.document(document.id).updateFields { User.UID to uid }
        } catch (ex: CancellationException) {
            throw ex
        } catch (ex: Exception) {
            logging.debug(User::class.simpleName, ::retrieve.name, ex.message)
        }
        data.uid = uid
    }

    if (name != null && name != data.name) {
        try {
            collection.document(document.id).updateFields { User.NAME to name }
        } catch (ex: CancellationException) {
            throw ex
        } catch (ex: Exception) {
            logging.debug(User::class.simpleName, ::retrieve.name, ex.message)
        }
        val previous = data
        // copy() only carries constructor properties: keep the document id and the scoreboard.
        data = data.copy(name = name).also {
            it.id = previous.id
            it.scoreboard.addAll(previous.scoreboard)
        }
    }
    return data
}
