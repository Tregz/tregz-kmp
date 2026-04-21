package com.tregz.compose.io

import com.tregz.compose.di.Intelligence
import com.tregz.reusable.di.Backend
import com.tregz.reusable.di.console
import com.tregz.reusable.di.language
import com.tregz.reusable.di.platform
import com.tregz.reusable.er.Ask
import com.tregz.reusable.er.Initializer
import com.tregz.reusable.er.Response
import com.tregz.reusable.er.Strings
import com.tregz.reusable.er.Trivia
import com.tregz.reusable.er.User
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.launch

class Presenter(
    initializer: Initializer,
    private val backend: Backend,
    private val intelligence: Intelligence
) : Retain() {
    private val file = Presenter::class.simpleName

    private val _strings = MutableStateFlow(Strings.instance)
    val strings: StateFlow<Strings> = _strings.asStateFlow()

    private val default = Ask(
        strings.value.tvLoadingText,
        listOf(
            strings.value.tvLoadingText,
            strings.value.tvLoadingText,
            strings.value.tvLoadingText,
            strings.value.tvLoadingText
        )
    )

    private val _players = MutableStateFlow(listOf<User>())
    val players: StateFlow<List<User>> = _players.asStateFlow()

    private val _question = MutableStateFlow(IndexedValue(0, default))
    val question: StateFlow<IndexedValue<Ask>> = _question.asStateFlow()

    private var _subject = MutableStateFlow(initializer.subject)
    var subject: StateFlow<String> = _subject.asStateFlow()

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
        backend.initialize(platform.name)
        scope.launch {
            try {
                console.log(file, ::launch.name, "Init")
                if (language.code != "en") {
                   backend.interpret?.retrieve()?.let {
                        _strings.value = it
                        console.log(file, ::launch.name, "Cloud strings")
                    } ?: run {
                        intelligence.translator?.initialize()?.let {
                            _strings.value = it
                            detached.launch {
                                try {
                                    backend.interpret?.upload(it)
                                } catch (ex: Throwable) {
                                    console.log(file, ::launch.name, ex.message)
                                }
                            }
                        }
                    }
                }

                console.log(file, ::launch.name, "Should get cloud quiz")
                 if (_subject.value != Initializer.DEFAULT &&
                     !(backend.exercise?.exists(_subject.value) ?: false)) {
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
                    onAuthFailure(strings.value.txAuthPermissionsFailure)
                else
                    onAuthFailure(error)
            } ?: User(null, null, null)
        }
    }

    fun next(success: Boolean) {
        detached.launch {
            try {
                backend.exercise?.update(_trivia.value.id, _question.value.index, success)
                console.log(file, ::next.name, "email? ${_user.value.email}")
                if (_user.value.email != null)
                    backend.account?.upload(_user.value)
            } catch (ex: Throwable) {
                console.log(file, ::next.name, ex.message)
            }
        }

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
        backend.exercise?.retrieve(_subject.value) { data ->
            intelligence.translator?.localize(data)
        }?.let {
            it.user = { _user.value }
            _trivia.value = it
            first()
        } ?: run {
            intelligence.creator?.initialize(_subject.value) { _user.value }?.let {
                if (language.code == "en") {
                    it.user = { _user.value }
                    _trivia.value = it
                    first()
                }
                it.id = backend.exercise?.insert(it)
                translate(it)
            }
        }

        board()
    }

    fun reauth(context: Any?) {
        if (_user.value.id == null) {
            detached.launch {
                backend.account?.observe(context, _user.value) {
                    _user.value = it
                }
            }
        }
    }

    suspend fun submit(subject: String) : Response<String> {
        val response = intelligence.creator?.submit(subject)
        if (_subject.value != response?.result) {
            response?.result?.let {
                _subject.value
                quiz()
            }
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