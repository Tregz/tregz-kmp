package com.tregz.quiz.shared.io.cloud

import com.tregz.quiz.shared.di.logging
import com.tregz.quiz.shared.io.model.localize
import com.tregz.quiz.compose.io.cloud.CloudExam
import com.tregz.quiz.compose.di.language
import com.tregz.quiz.compose.io.model.Ask
import com.tregz.quiz.compose.ai.Localized
import com.tregz.quiz.compose.io.model.Trivia
import dev.gitlive.firebase.Firebase
import dev.gitlive.firebase.auth.auth
import dev.gitlive.firebase.firestore.CollectionReference
import dev.gitlive.firebase.firestore.FieldPath
import dev.gitlive.firebase.firestore.firestore
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.first
import kotlinx.coroutines.flow.flow

class CloudInterrogate : CloudExam {
    private val file = CloudInterrogate::class.simpleName

    private val collection: Flow<CollectionReference>
        get() = flow {
            if (Firebase.auth.currentUser == null)
                Firebase.auth.signInAnonymously()
            emit(Firebase.firestore.collection("quizzes"))
        }

    override suspend fun all() : List<String> {
        return collection.first().get().documents.map { it.get<String>(Trivia.NAME) }
    }

    override suspend fun exists(subject: String) : Boolean {
        return collection.first().where {
            Trivia.NAME.equalTo(subject)
        }.get().documents.isNotEmpty()
    }

    override suspend fun insert(data: Trivia): String {
        return collection.first().add(data).id
    }

    override suspend fun insert(id: String, data: Ask) {
        val document = collection.first().document(id)
        val questions = document.get().get<List<Ask>>(Trivia.QUESTIONS)
        val updated = questions + data
        document.updateFields { Trivia.QUESTIONS to updated }
        if (language.code != "en")
            data.localize(id)
    }

    override suspend fun localize(id: String, data: Localized) {
        val document = collection.first().document(id)
        val path = FieldPath("strings", language.code)
        val strings = document.get().get<List<Localized>?>(path) ?: emptyList()
        val updated = strings + data
        document.update(path to updated)
    }

    override suspend fun localize(id: String, data: List<Localized>) {
        val path = FieldPath("strings", language.code)
        collection.first().document(id).update(path to data)
    }

    override suspend fun retrieve(
        subject: String,
        onAppend: suspend (Trivia) -> Unit,
        onLocalize: suspend (Trivia) -> Unit) : Trivia? {
        val snapshots = collection.first().where {
            Trivia.NAME.equalTo(subject)
        }.get().documents
        try {
            val snapshot = snapshots.firstOrNull()
            val data = snapshot?.data<Trivia?>()
            val size = data?.questions?.size
            logging.debug(file, ::retrieve.name,"$size questions.")
            if (data?.questions?.isEmpty() != false) return null
            data.id = snapshot.id

            if (data.questions.size < 100) {
                onAppend(data)
            }

            if (language.code != "en") {
                val path = FieldPath("strings", language.code)
                val strings = snapshot.get<List<Localized>?>(path)
                val questions = data.questions
                strings?.let {
                    var list = it
                    // TODO
                    if (list.size < questions.size) data.id?.let { id ->
                        list = it.toMutableList().apply {
                            add(questions.last().localize(id))
                        }.toList()
                    }

                    logging.debug(file, ::retrieve.name, "Strings localized")
                    data.questions = questions.zip(list) { question, translation ->
                        question.copy(inquiry = translation.inquiry, options = translation.options)
                    }
                    data.translated = it.isNotEmpty()
                } ?: run {
                    logging.debug(file, ::retrieve.name, "Will be localized")
                    onLocalize(data)
                }
            }

            return data
        } catch (ex: Exception) {
            logging.debug(file, ::retrieve.name, ex.message)
            return null
        }
    }

    override suspend fun update(id: String?, position: Int, success: Boolean) {
        logging.debug(file, ::update.name, "Id: $id at position: $position")
        if (id == null) return
        val document = collection.first().document(id)
        val questions = document.get().get<List<Ask>>(Trivia.QUESTIONS)
        try {
            if (success)
                questions[position].score += 1
            questions[position].total += 1
        } catch (ex: Exception) {
            logging.debug(file, "upload", ex.message)
        }
        document.updateFields { Trivia.QUESTIONS to questions }
    }
}