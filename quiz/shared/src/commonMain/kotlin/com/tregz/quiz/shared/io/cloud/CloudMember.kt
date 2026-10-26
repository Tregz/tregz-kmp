package com.tregz.quiz.shared.io.cloud

import com.tregz.quiz.shared.di.auth
import com.tregz.quiz.shared.di.logging
import com.tregz.quiz.shared.io.model.retrieve
import com.tregz.quiz.compose.io.cloud.CloudAccount
import com.tregz.quiz.compose.di.console
import com.tregz.quiz.compose.io.model.User
import dev.gitlive.firebase.Firebase
import dev.gitlive.firebase.auth.auth
import dev.gitlive.firebase.firestore.Direction
import dev.gitlive.firebase.firestore.firestore

class CloudMember : CloudAccount {
    private val file = CloudMember::class.simpleName

    override fun current() : User {
        return try {
            User(
                Firebase.auth.currentUser?.email,
                Firebase.auth.currentUser?.displayName,
                Firebase.auth.currentUser?.uid
            )
        } catch (ex: Exception) {
            logging.debug(file, ::current.name, ex.message)
            User(null, null, null)
        }
    }

    override suspend fun observe(
        context: Any?,
        current: User,
        onAuthStateChanged: (User) -> Unit
    ) {
        try {
            auth.user(context).collect {
                if (current.id?.isEmpty() == false)
                    onAuthStateChanged(sync(current.apply { uid = it.uid }))
                else
                    onAuthStateChanged(sync(it))
            }
        } catch (ex: Throwable) {
            logging.debug(file, ::observe.name, ex.message)
        }
    }

    override suspend fun players(id: String) : List<User> {
        if (Firebase.auth.currentUser == null) Firebase.auth.signInAnonymously()
        val collection = Firebase.firestore.collection("users")
        val users = mutableListOf<User>()
        val field = "quizzes.$id"
        val snapshots = collection
            .where { field greaterThanOrEqualTo 0 }
            .orderBy(field, Direction.DESCENDING)
            .limit(4)
            .get().documents
        snapshots.forEach { users.add(it.data<User>()) }
        return users.sortedByDescending { it.board(id).points }
    }

    override suspend fun retrieve(context: Any?, onAuthFailure: (String) -> Unit) : User {
        console.log(file, ::retrieve.name, "Email: ${Firebase.auth.currentUser?.email}")

        if (Firebase.auth.currentUser?.email == null) {
            try {
                val response = auth.login(context)
                response.result?.let { user ->
                    logging.debug(file, ::retrieve.name, "User: ${user.email}")
                    return sync(user)
                } ?: run {
                    logging.debug(file, ::retrieve.name, response.throwable?.message)
                }
            } catch (ex: Throwable) {
                logging.debug(file, ::retrieve.name, ex.message)
                ex.message?.let { onAuthFailure(it) }
            }
        } else {
            auth.logout(context)
        }

        return User(
            Firebase.auth.currentUser?.email,
            Firebase.auth.currentUser?.displayName,
            Firebase.auth.currentUser?.uid
        ).apply {
            id = Firebase.auth.currentUser?.uid
        }
    }

    private suspend fun sync(user: User) : User {
        val collection = Firebase.firestore.collection("users")

        user.uid?.let {
            val documents = collection.where { "uid".equalTo(user.uid) }.get().documents
            logging.debug(file, ::sync.name, "documents: ${documents.size}")
            documents.firstOrNull()?.let { document ->
                val data = document.data<User>()
                data.id = document.id
                return data
            }
        }

        (user.id ?: user.uid)?.let {
            val document = collection.document(it).get()
            if (!document.exists) {
                val query = collection.where { "email".equalTo(user.email) }
                val first = query.get().documents.firstOrNull()
                if (first != null) {
                    return user.retrieve(collection, first)
                }

                if (user.email?.isEmpty() == false) {
                    user.id = collection.add(user).id
                }
            } else {
                return user.retrieve(collection, document)
            }
        }
        return user
    }

    override suspend fun upload(user: User) {
        logging.debug(file, "upload", "Should update user ${user.id}")
        if (Firebase.auth.currentUser == null || user.id == null) return
        val collection = Firebase.firestore.collection("users")
        user.id?.let {
            val document = collection.document(it)
            if (document.get().exists)
                document.update(user)
            else
                document.set(user)
        }
    }
}