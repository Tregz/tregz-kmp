package com.tregz.app.io

import com.tregz.app.di.auth
import com.tregz.app.er.retrieve
import com.tregz.reusable.di.Backend
import com.tregz.reusable.di.console
import com.tregz.reusable.di.language
import com.tregz.reusable.er.Ask
import com.tregz.reusable.er.Localized
import com.tregz.reusable.er.Strings
import com.tregz.reusable.er.Trivia
import com.tregz.reusable.er.User
import dev.gitlive.firebase.Firebase
import dev.gitlive.firebase.analytics.analytics
import dev.gitlive.firebase.auth.auth
import dev.gitlive.firebase.firestore.Direction
import dev.gitlive.firebase.firestore.FieldPath
import dev.gitlive.firebase.firestore.firestore

object Cloud : Backend {

    private val file = Cloud::class.simpleName

    fun current() : User {
        return try {
            User(
                Firebase.auth.currentUser?.email,
                Firebase.auth.currentUser?.displayName,
                Firebase.auth.currentUser?.uid
            )
        } catch (ex: Exception) {
            console.log(file, ::current.name, ex.message)
            User(null, null, null)
        }
    }

    override suspend fun exists(subject: String) : Boolean {
        if (Firebase.auth.currentUser == null) Firebase.auth.signInAnonymously()
        val collection = Firebase.firestore.collection("quizzes")
        val snapshots = collection.where { "name".equalTo(subject) }.get().documents
        return snapshots.isNotEmpty()
    }

    override fun initialize(platform: String) {
        try {
            Firebase.analytics.logEvent("App", mapOf(
                "Platform" to platform,
                "Language" to language.code
            ))
        } catch (ex: Exception) {
            // Firebase may not be initialized
            println(ex.message)
        }
    }

    override suspend fun localize() : Strings? {
        if (Firebase.auth.currentUser == null) Firebase.auth.signInAnonymously()
        val collection = Firebase.firestore.collection("strings")
        val document = collection.document(language.code)
        val snapshot = document.get()

        if (!snapshot.exists) return null
        val version = snapshot.get<Int?>("version")
        if (version != Strings.Companion.VERSION_INT) {
            console.log(file, ::localize.name, "Delete outdated strings")
            document.delete()
            return null
        }

        var data: Strings? = null
        try {
            data = snapshot.data<Strings>()
        } catch (ex: Exception) {
            console.log(file, ::localize.name, ex.message)
        }
        return data
    }

    override suspend fun login(context: Any?, current: User, onAuthStateChanged: (User) -> Unit) {
        try {
            auth.user(context).collect {
                if (current.id?.isEmpty() == false)
                    onAuthStateChanged(retrieve(current.apply { uid = it.uid }))
                else
                    onAuthStateChanged(retrieve(it))
            }
        } catch (ex: Throwable) {
            // console.log(file, ::login.name, ex.message)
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

    override suspend fun quiz(subject: String, onLocalize: suspend (Trivia) -> Unit) : Trivia? {
        if (Firebase.auth.currentUser == null) Firebase.auth.signInAnonymously()
        val collection = Firebase.firestore.collection("quizzes")
        try {

            val snapshots = collection.where { "name".equalTo(subject) }.get().documents
            val snapshot = snapshots.firstOrNull()
            val data = snapshot?.data<Trivia?>()
            //console.log(file, ::quiz.name,"${data?.questions?.size} questions.")
            if (data?.questions?.isEmpty() != false) return null
            data.id = snapshot.id
            if (language.code != "en") {
                val path = FieldPath("strings", language.code)
                val strings = snapshot.get<List<Localized>?>(path)
                val questions = data.questions
                //console.log(file, ::quiz.name, "strings? ${strings != null}")
                strings?.let {
                    data.questions = questions.zip(it) { question, translation ->
                        question.copy(inquiry = translation.inquiry, options = translation.options)
                    }
                } ?: run {
                    onLocalize(data)
                }
            }
            return data
        } catch (ex: Exception) {
            console.log(file, ::quiz.name, ex.message)
            return null
        }
    }

    override suspend fun retrieve(context: Any?) : User {
        if (Firebase.auth.currentUser?.email == null) {
            val response = auth.login(context)
            response.result?.let { user ->
                return retrieve(user)
            } ?: run {
                console.log(file, ::login.name, response.throwable?.message)
            }
        } else {
            // TODO Google sign out
            console.log(file, ::login.name, "email? ${Firebase.auth.currentUser?.email}")
            //Firebase.auth.signOut()
        }

        return User(
            Firebase.auth.currentUser?.email,
            Firebase.auth.currentUser?.displayName,
            Firebase.auth.currentUser?.uid
        ).apply {
            id = Firebase.auth.currentUser?.uid
        }
    }

    suspend fun retrieve(user: User) : User {
        val collection = Firebase.firestore.collection("users")

        user.uid?.let {
            val documents = collection.where { "uid".equalTo(user.uid) }.get().documents
            console.log(file, ::retrieve.name, "documents: ${documents.size}")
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

    override suspend fun upload(data: Trivia) : String {
        if (Firebase.auth.currentUser == null) Firebase.auth.signInAnonymously()
        return Firebase.firestore.collection("quizzes").add(data).id
    }

    override suspend fun upload(data: Strings) {
        if (Firebase.auth.currentUser == null) Firebase.auth.signInAnonymously()
        val collection = Firebase.firestore.collection("strings")
        val ref = collection.document(language.code)
        val document = ref.get()
        if (!document.exists)
            ref.set(data)
        else
            ref.update(data)
    }

    override suspend fun upload(id: String?, position: Int, success: Boolean) {
        console.log(file, "upload", "Id: $id at position: $position")
        if (id == null) return
        if (Firebase.auth.currentUser == null) Firebase.auth.signInAnonymously()
        val collection = Firebase.firestore.collection("quizzes")
        val document = collection.document(id)
        val questions = document.get().get<List<Ask>>("questions")
        try {
            if (success)
                questions[position].score += 1
            questions[position].total += 1
        } catch (ex: Exception) {
            console.log(file, "upload", ex.message)
        }
        document.updateFields { "questions" to questions }
    }

    suspend fun upload(id: String, data: List<Localized>) {
        if (Firebase.auth.currentUser == null) Firebase.auth.signInAnonymously()
        val collection = Firebase.firestore.collection("quizzes")
        val path = FieldPath("strings", language.code)
        collection.document(id).update(path  to data)
    }

    override suspend fun upload(user: User) {
        console.log(file, "upload", "Should update user ${user.id}")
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