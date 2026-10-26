package com.tregz.quiz.shared.io.cloud

import com.tregz.quiz.shared.ai.Subjects
import com.tregz.quiz.shared.di.logging
import com.tregz.quiz.shared.io.model.localize
import com.tregz.quiz.shared.io.model.withTranslations
import com.tregz.quiz.compose.io.cloud.CloudExam
import com.tregz.quiz.compose.di.language
import com.tregz.quiz.compose.io.model.Ask
import com.tregz.quiz.compose.ai.Localized
import com.tregz.quiz.compose.io.model.Trivia
import dev.gitlive.firebase.Firebase
import dev.gitlive.firebase.firestore.CollectionReference
import dev.gitlive.firebase.firestore.FieldPath
import dev.gitlive.firebase.firestore.firestore
import kotlinx.coroutines.CancellationException
import kotlinx.coroutines.NonCancellable
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.first
import kotlinx.coroutines.flow.flow
import kotlinx.coroutines.sync.Mutex
import kotlinx.coroutines.sync.withLock
import kotlinx.coroutines.withContext

class CloudInterrogate : CloudExam {
    private val file = CloudInterrogate::class.simpleName

    private val collection: Flow<CollectionReference>
        get() = flow {
            ensureSignedIn(file)
            emit(Firebase.firestore.collection("quizzes"))
        }

    // Work already running for a quiz id (append, localize), so repeated retrieves do not duplicate it.
    private val inFlight = mutableSetOf<String>()
    private val lock = Mutex()

    private suspend fun guarded(key: String, block: suspend () -> Unit) {
        val acquired = lock.withLock { inFlight.add(key) }
        if (!acquired) return
        try {
            block()
        } finally {
            withContext(NonCancellable) { lock.withLock { inFlight.remove(key) } }
        }
    }

    override suspend fun all() : List<String> {
        return try {
            collection.first().get().documents.mapNotNull { document ->
                runCatching { document.get<String>(Trivia.NAME) }.getOrNull()
            }
        } catch (ex: CancellationException) {
            throw ex
        } catch (ex: Exception) {
            logging.debug(file, ::all.name, ex.message)
            emptyList()
        }
    }

    override suspend fun catalog(): Map<String, List<String>> {
        val result = mutableMapOf<String, MutableList<String>>()
        try {
            collection.first().get().documents.forEach { doc ->
                val name = runCatching { doc.get<String>(Trivia.NAME) }.getOrNull()
                    ?: return@forEach
                val cat = runCatching { doc.get<String?>("category") }.getOrNull() ?: "other"
                result.getOrPut(cat) { mutableListOf() }.add(name)
            }
        } catch (ex: CancellationException) {
            throw ex
        } catch (ex: Exception) {
            logging.debug(file, ::catalog.name, ex.message)
        }
        return result
    }

    override suspend fun exists(subject: String) : Boolean {
        return try {
            collection.first().where {
                Trivia.NAME.equalTo(subject.trim())
            }.get().documents.isNotEmpty()
        } catch (ex: CancellationException) {
            throw ex
        } catch (ex: Exception) {
            logging.debug(file, ::exists.name, ex.message)
            false
        }
    }

    override suspend fun insert(data: Trivia): String {
        return collection.first().add(data).id
    }

    override suspend fun insert(id: String, data: Ask) {
        val document = collection.first().document(id)
        // Transaction: concurrent appends cannot overwrite each other, and the bank stays capped.
        val added = Firebase.firestore.runTransaction<Boolean> {
            val questions = get(document).get<List<Ask>?>(Trivia.QUESTIONS)
            if (questions == null
                || questions.size >= Subjects.TOTAL
                || questions.any { it.inquiry == data.inquiry }) {
                false
            } else {
                val updated = questions + data
                updateFields(document) { Trivia.QUESTIONS to updated }
                true
            }
        }
        if (added && language.code != "en")
            data.localize(id)
    }

    override suspend fun localize(id: String, data: Localized) {
        val document = collection.first().document(id)
        val path = FieldPath("strings", language.code)
        Firebase.firestore.runTransaction<Unit> {
            val strings = get(document).get<List<Localized>?>(path) ?: emptyList()
            val updated = strings + data
            updateFields(document) { path to updated }
        }
    }

    override suspend fun localize(id: String, data: List<Localized>) {
        val path = FieldPath("strings", language.code)
        collection.first().document(id).update(path to data)
    }

    override suspend fun retrieve(
        subject: String,
        onAppend: suspend (Trivia) -> Unit,
        onLocalize: suspend (Trivia) -> Unit) : Trivia? {
        try {
            val snapshot = collection.first().where {
                Trivia.NAME.equalTo(subject.trim())
            }.get().documents.firstOrNull() ?: return null
            val data = snapshot.data<Trivia?>() ?: return null
            logging.debug(file, ::retrieve.name,"${data.questions.size} questions.")
            if (data.questions.isEmpty()) return null
            data.id = snapshot.id

            if (data.questions.size < Subjects.TOTAL) {
                guarded("append:${snapshot.id}") { onAppend(data) }
            }

            if (language.code != "en") {
                val path = FieldPath("strings", language.code)
                val strings = runCatching { snapshot.get<List<Localized>?>(path) }.getOrNull()
                val questions = data.questions
                strings?.let {
                    var list = it
                    // One question short: translate the newest one and append it locally.
                    if (list.size == questions.size - 1) data.id?.let { id ->
                        questions.lastOrNull()?.let { last ->
                            list = it + last.localize(id)
                        }
                    }

                    logging.debug(file, ::retrieve.name, "Strings localized")
                    // Positions without a usable translation keep their original text.
                    data.questions = questions.withTranslations(list)
                    data.translated = it.isNotEmpty()
                } ?: run {
                    logging.debug(file, ::retrieve.name, "Will be localized")
                    guarded("localize:${snapshot.id}:${language.code}") { onLocalize(data) }
                }
            }

            return data
        } catch (ex: CancellationException) {
            throw ex
        } catch (ex: Exception) {
            logging.debug(file, ::retrieve.name, ex.message)
            return null
        }
    }

    override suspend fun update(id: String?, position: Int, success: Boolean) {
        logging.debug(file, ::update.name, "Id: $id at position: $position")
        if (id == null) return
        try {
            val document = collection.first().document(id)
            // Transaction: the whole question array is rewritten, so it must not race another answer.
            // Firestore cannot increment a counter inside an array element, hence no FieldValue.increment.
            Firebase.firestore.runTransaction<Unit> {
                val questions = get(document).get<List<Ask>?>(Trivia.QUESTIONS)
                if (questions != null && position in questions.indices) {
                    val target = questions[position]
                    if (success) target.score += 1
                    target.total += 1
                    updateFields(document) { Trivia.QUESTIONS to questions }
                }
            }
        } catch (ex: CancellationException) {
            throw ex
        } catch (ex: Exception) {
            logging.debug(file, ::update.name, ex.message)
        }
    }
}
