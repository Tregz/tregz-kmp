package com.tregz.app.io.cloud

import com.tregz.app.di.logging
import com.tregz.compose.io.cloud.Exam
import com.tregz.compose.di.language
import com.tregz.compose.er.Ask
import com.tregz.compose.ai.Localized
import com.tregz.compose.er.Trivia
import dev.gitlive.firebase.Firebase
import dev.gitlive.firebase.auth.auth
import dev.gitlive.firebase.firestore.FieldPath
import dev.gitlive.firebase.firestore.firestore

class Interrogate : Exam {
    private val file = Interrogate::class.simpleName

    override suspend fun all() : List<String> {
        if (Firebase.auth.currentUser == null) Firebase.auth.signInAnonymously()
        val snapshots = Firebase.firestore.collection("quizzes").get().documents
        return snapshots.map { it.get<String>("name") }
    }

    override suspend fun exists(subject: String) : Boolean {
        if (Firebase.auth.currentUser == null) Firebase.auth.signInAnonymously()
        val collection = Firebase.firestore.collection("quizzes")
        val snapshots = collection.where { "name".equalTo(subject) }.get().documents
        return snapshots.isNotEmpty()
    }

    override suspend fun insert(data: Trivia) : String {
        if (Firebase.auth.currentUser == null) Firebase.auth.signInAnonymously()
        return Firebase.firestore.collection("quizzes").add(data).id
    }

    override suspend fun retrieve(subject: String, onLocalize: suspend (Trivia) -> Unit) : Trivia? {
        if (Firebase.auth.currentUser == null) Firebase.auth.signInAnonymously()
        val collection = Firebase.firestore.collection("quizzes")
        try {

            val snapshots = collection.where { "name".equalTo(subject) }.get().documents
            val snapshot = snapshots.firstOrNull()
            val data = snapshot?.data<Trivia?>()
            //logging.log(file, ::quiz.name,"${data?.questions?.size} questions.")
            if (data?.questions?.isEmpty() != false) return null
            data.id = snapshot.id
            if (language.code != "en") {
                val path = FieldPath("strings", language.code)
                val strings = snapshot.get<List<Localized>?>(path)
                val questions = data.questions
                //logging.log(file, ::quiz.name, "strings? ${strings != null}")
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
            logging.log(file, ::retrieve.name, ex.message)
            return null
        }
    }

    override suspend fun update(id: String?, position: Int, success: Boolean) {
        logging.log(file, "upload", "Id: $id at position: $position")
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
            logging.log(file, "upload", ex.message)
        }
        document.updateFields { "questions" to questions }
    }
}