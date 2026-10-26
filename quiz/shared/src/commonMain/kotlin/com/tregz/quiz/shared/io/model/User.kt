package com.tregz.quiz.shared.io.model

import com.tregz.quiz.shared.di.logging
import com.tregz.quiz.compose.io.model.User
import dev.gitlive.firebase.firestore.CollectionReference
import dev.gitlive.firebase.firestore.DocumentSnapshot

suspend fun User.retrieve(
    collection: CollectionReference,
    document: DocumentSnapshot
) : User {
    var data = document.data<User>()
    data.id = document.id

    if (uid != data.uid) {
        logging.debug(User::class.simpleName, ::retrieve.name, "Update uid: $uid")
        collection.document(document.id).updateFields { User.UID to uid }
        data.uid = uid
    }

    if (name != data.name) {
        collection.document(document.id).updateFields { User.NAME to name }
        data = data.copy(name = name)
    }
    return data
}