package com.tregz.quiz.compose.io

import com.tregz.quiz.compose.ai.Intelligence
import com.tregz.quiz.compose.io.cloud.CloudBackend
import com.tregz.quiz.compose.di.console
import com.tregz.quiz.compose.di.language
import com.tregz.quiz.compose.io.model.Ask
import com.tregz.quiz.compose.ai.Strings
import com.tregz.quiz.compose.io.model.Trivia
import com.tregz.quiz.compose.io.model.User
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.launch
import kotlin.collections.set
import kotlin.text.append
import kotlin.text.insert

class Presenter(
    initializer: Initializer,
    private val backend: CloudBackend,
    private val intelligence: Intelligence,
    private val strings: () -> Strings
) : Retain() {
    private val file = Presenter::class.simpleName

    private val default = Ask(
        strings().tvLoadingText,
        listOf(
            strings().tvLoadingText,
            strings().tvLoadingText,
            strings().tvLoadingText,
            strings().tvLoadingText
        )
    )

    private val _players = MutableStateFlow(listOf<User>())
    val players: StateFlow<List<User>> = _players.asStateFlow()

    private val _question = MutableStateFlow(IndexedValue(0, default))
    val question: StateFlow<IndexedValue<Ask>> = _question.asStateFlow()

    private var _subject = MutableStateFlow(initializer.subject)
    var subject: StateFlow<String> = _subject.asStateFlow()

    private var subjects = listOf(Initializer.DEFAULT)

    private val _trivia = MutableStateFlow(
        Trivia(
            subject.value,
            listOf(default)
        ) { _user.value })

    val trivia: StateFlow<Trivia> = _trivia.asStateFlow()

    private val _user = MutableStateFlow(initializer.user)
    val user: StateFlow<User> = _user.asStateFlow()

    private var i = 1

    init {
        scope.launch {
            try {
                console.log(file, ::launch.name, "Should get cloud quiz")
                if (_subject.value != Initializer.DEFAULT &&
                    !(backend.exam?.exists(_subject.value) ?: false)
                ) {
                    console.log(file, ::launch.name, "Validate subject")
                    intelligence.creator?.submit(_subject.value)?.result?.let {
                        _subject.value = it
                    }
                }
                quiz()
            } catch (ex: Throwable) {
                console.log(file, ::launch.name, ex.message)
            }
        }
    }

    suspend fun all(): List<String> {
        console.log(file, ::all.name, "subjects: ${subjects.size}")
        if (subjects.size == 1) subjects = backend.exam?.all() ?: listOf(Initializer.DEFAULT)
        return subjects
    }

    private suspend fun board() {
        _trivia.value.id?.let { id ->
            backend.account?.players(id)?.let {
                _players.value = it
            }
        }
    }

    fun first(level: Int = 0) {
        _user.value.board(_trivia.value.id).level = level
        _trivia.value.mix()
        _question.value = _trivia.value.first(default)
//        console.log(file, ::first.name, "Trivia: ${_trivia.value.id}")
//        console.log(file, ::first.name, "Experts: ${_trivia.value.difficults}")
//        console.log(file, ::first.name, "level: $level. Level: ${_user.value.board(_trivia.value.id).level}")
//        console.log(file, ::first.name, "Question difficulty: ${_question.value.value.difficulty}")
        // TODO update cloud level
    }

    fun login(context: Any?, onAuthFailure: (String) -> Unit = {}) {
        scope.launch {
            _user.value = backend.account?.retrieve(context) { error ->
                if (error == "Missing or insufficient permissions.")
                    onAuthFailure(strings().txAuthPermissionsFailure)
                else
                    onAuthFailure(error)
            } ?: User(null, null, null)
        }
    }

    fun member(context: Any?) {
        if (_user.value.id == null) {
            detached.launch {
                backend.account?.observe(context, _user.value) {
                    _user.value = it
                }
            }
        }
    }

    fun next() {
        val answered = _user.value.board(_trivia.value.id).scores.map { it.key }
        var question: IndexedValue<Ask>? = null
        while (question == null && _trivia.value.questions.size > i) {
            if (answered.contains(_trivia.value.shuffled[i].index.toString())) {
                i += 1
            } else {
                question = _trivia.value.shuffled[i]
                _question.value = question
                i += 1
            }
        }
    }

    suspend fun quiz() {
        console.log(file, ::quiz.name, "Should get data")
        backend.exam?.retrieve(_subject.value, { data ->
            console.log(file, ::quiz.name, "Should append new data")
            intelligence.creator?.append(data)?.let { ask ->
                data.questions = data.questions.toMutableList().apply { add(ask) }.toList()
                data.id?.let { backend.exam?.insert(it, ask) }
                console.log(file, ::quiz.name, "New answer generated")
            }
        }) { data ->
            intelligence.translator?.localize(data)
        }?.let {
            it.user = { _user.value }
            _trivia.value = it
            first()
        } ?: run {
            console.log(file, ::quiz.name, "Will generate new data")
            intelligence.creator?.generate(_subject.value) { _user.value }?.let {
                if (language.code == "en") {
                    it.user = { _user.value }
                    _trivia.value = it
                    first()
                }
                it.id = backend.exam?.insert(it)
                // TODO
                translate(it)
            }
        }

        board()
    }

    fun record(success: Boolean, onUpdated: () -> Unit) {
        detached.launch {
            try {
                val position = _question.value.index
                _trivia.value.id?.let {
                    _user.value.quizzes[it] = _user.value.board(it).points
                    _user.value.board(it).scores[position.toString()] = success
                    onUpdated()
                    backend.exam?.update(it, position, success)
                }

                if (_user.value.email != null)
                    backend.account?.upload(_user.value)
            } catch (ex: Throwable) {
                console.log(file, ::next.name, ex.message)
            }
        }
    }

    suspend fun submit(subject: String, isValid: Boolean): Response<String> {
        val response = if (!isValid)
            intelligence.creator?.submit(subject)
        else
            Response(subject)

        if (_subject.value != response?.result) {
            response?.result?.let {
                _subject.value = it
                quiz()
            }
        } else if (_subject.value != subject) {
            _subject.value = subject
            quiz()
        }
        return response ?: Response(subject)
    }

    fun translate(trivia: Trivia) {
        scope.launch {
            if (language.code != "en") {
                intelligence.translator?.localize(trivia)
                _trivia.value = trivia
                first()
            }
        }
    }

    fun update() {
        scope.launch {
            try {
                board()
            } catch (ex: Throwable) {
                console.log(file, ::update.name, ex.message)
            }
        }
    }
}