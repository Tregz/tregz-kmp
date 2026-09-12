package com.tregz.app.io.model

import com.tregz.app.di.logging
import com.tregz.compose.io.model.User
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
        collection.document(document.id).updateFields { "uid" to uid }
        data.uid = uid
    }

    if (name != data.name) {
        collection.document(document.id).updateFields { "name" to name }
        data = data.copy(name = name)
    }
    return data
}