package com.tregz.app.io

import com.tregz.reusable.di.console

class Presenter(private val isPreview: Boolean) : Retain() {
    private val file = Presenter::class.simpleName

 //   private val resources by lazy { Resources() }
//    private val subjects by lazy { Subjects() }

//    private val _strings = MutableStateFlow(Strings.instance)
//    val strings: StateFlow<Strings> = _strings.asStateFlow()
//
//    private val default = Ask(
//        strings.value.tvLoadingText,
//        listOf(
//            strings.value.tvLoadingText,
//            strings.value.tvLoadingText,
//            strings.value.tvLoadingText,
//            strings.value.tvLoadingText))
//
//    private val _players = MutableStateFlow(listOf<User>())
//    val players: StateFlow<List<User>> = _players.asStateFlow()
//
//    private val _question = MutableStateFlow(IndexedValue(0, default))
//    val question: StateFlow<IndexedValue<Ask>> = _question.asStateFlow()
//
//    private var _subject = MutableStateFlow(Subjects.initial)
//    var subject: StateFlow<String> = _subject.asStateFlow()
//
//    private val _trivia = MutableStateFlow(
//        Trivia(
//            subject.value,
//            listOf(default)
//        ) { _user.value })
//
//    val trivia: StateFlow<Trivia> = _trivia.asStateFlow()
//
//    private val _user = MutableStateFlow(
//        if (!isPreview) {
//            try {
//                Cloud.current()
//            } catch (ex: Exception) {
//                console.log(file, ::user.name, ex.message)
//                User(null, null, null)
//            }
//        } else User(null, null, null)
//    )
//    val user: StateFlow<User> = _user.asStateFlow()

    private var i = 1

    init {
        console.log(file, "init","isPreview $isPreview")
//        if (!isPreview) {
//            Cloud.initialize(platform.name)
//
//            scope.launch {
//                try {
//                    console.log(file, ::launch.name, "Init")
//                    if (language.code != "en") {
//                        Cloud.localize()?.let {
//                            _strings.value = it
//                            console.log(file, ::launch.name, "Cloud strings")
//                        } ?: run {
//                            resources.initialize()?.let {
//                                _strings.value = it
//                                detached.launch {
//                                    try {
//                                        Cloud.upload(it)
//                                    } catch (ex: Throwable) {
//                                        console.log(file, ::launch.name, ex.message)
//                                    }
//                                }
//                            }
//                        }
//                    }
//
//                    console.log(file, ::launch.name, "Should get cloud quiz")
//                     if (_subject.value != Subjects.DEFAULT && !Cloud.exists(_subject.value))
//                         subjects.submit(_subject.value).result?.let { _subject.value = it }
//                    quiz()
//                } catch (ex: Throwable) {
//                    console.log(file, ::launch.name, ex.message)
//                }
//            }
//        }
    }

//    private suspend fun board() {
//        _trivia.value.id?.let {
//            _players.value = Cloud.players(it)
//        }
//    }
//
//    fun login(context: Any?) {
//        scope.launch {
//            try {
//                _user.value = Cloud.retrieve(context)
//            } catch (e: Throwable) {
//                console.log(file, ::login.name, e.message)
//            }
//        }
//    }
//
//    fun next(success: Boolean) {
//        detached.launch {
//            try {
//                Cloud.upload(_trivia.value.id, _question.value.index, success)
//                console.log(file, ::next.name, "email? ${_user.value.email}")
//                if (_user.value.email != null)
//                    Cloud.upload(_user.value)
//            } catch (ex: Throwable) {
//                console.log(file, ::next.name, ex.message)
//            }
//        }
//
//        val answered = _user.value.board(_trivia.value.id).scores.map { it.key }
//        var question: IndexedValue<Ask>? = null
//        while (question == null && _trivia.value.questions.size > i) {
//            if (answered.contains(_trivia.value.shuffled[i].index.toString())) {
//                i += 1
//            } else {
//                question = _trivia.value.shuffled[i]
//                _question.value = question
//                i += 1
//            }
//        }
//    }
//
//    suspend fun quiz() {
//        Cloud.quiz(_subject.value) { data ->
//            resources.localize(data)
//        }?.let {
//            it.user = { _user.value }
//            _trivia.value = it
//            first()
//        } ?: run {
//            subjects.initialize(_subject.value) { _user.value }?.let {
//                if (language.code == "en") {
//                    it.user = { _user.value }
//                    _trivia.value = it
//                    first()
//                }
//                it.id = Cloud.upload(it)
//                translate(it)
//            }
//        }
//
//        board()
//    }
//
//    fun first(level: Int = 0) {
//        _user.value.board(_trivia.value.id).level = level
//        _trivia.value.mix()
//        _question.value = _trivia.value.first(default)
//        console.log(file, ::first.name, "Trivia: ${_trivia.value.id}")
//        console.log(file, ::first.name, "Experts: ${_trivia.value.difficults}")
//        console.log(file, ::first.name, "level: $level. Level: ${_user.value.board(_trivia.value.id).level}")
//        console.log(file, ::first.name, "Question difficulty: ${_question.value.value.difficulty}")
//        // TODO update cloud level
//    }
//
//    fun reauth(context: Any?) {
//        if (!isPreview) {
//            if (_user.value.id == null) {
//                detached.launch {
//                    Cloud.login(context, _user.value) {
//                        _user.value = it
//                    }
//                }
//            }
//        }
//    }
//
//    suspend fun submit(subject: String) : Response<String> {
//        val response = subjects.submit(subject)
//        if (_subject.value != response.result) {
//            response.result?.let {
//                _subject.value
//                quiz()
//            }
//        }
//        return response
//    }
//
//    fun translate(trivia: Trivia) {
//        scope.launch {
//            if (language.code != "en") {
//                resources.localize(trivia)
//                _trivia.value = trivia
//                first()
//            }
//        }
//    }
//
//    fun update() {
//        scope.launch {
//            try {
//                board()
//            } catch (ex: Throwable) {
//                console.log(file, ::update.name, ex.message)
//            }
//        }
//    }
}