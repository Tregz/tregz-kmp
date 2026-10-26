package com.tregz.quiz.compose.io

import com.tregz.quiz.compose.ai.Intelligence
import com.tregz.quiz.compose.io.cloud.CloudBackend
import com.tregz.quiz.compose.di.console
import com.tregz.quiz.compose.di.language
import com.tregz.quiz.compose.io.model.Ask
import com.tregz.quiz.compose.io.model.Category
import com.tregz.quiz.compose.ai.Strings
import com.tregz.quiz.compose.io.model.Status
import com.tregz.quiz.compose.io.model.Trivia
import com.tregz.quiz.compose.io.model.User
import kotlinx.coroutines.CancellationException
import kotlinx.coroutines.Job
import kotlinx.coroutines.TimeoutCancellationException
import kotlinx.coroutines.async
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.launch
import kotlinx.coroutines.sync.Mutex
import kotlinx.coroutines.sync.withLock
import kotlinx.coroutines.withTimeout
import kotlin.time.Duration.Companion.minutes
import kotlin.time.Duration.Companion.seconds
import kotlin.time.TimeMark
import kotlin.time.TimeSource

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
    private var subjectsMark: TimeMark? = null

    private val _trivia = MutableStateFlow(
        Trivia(
            subject.value,
            listOf(default)
        ) { _user.value })

    val trivia: StateFlow<Trivia> = _trivia.asStateFlow()

    private val _user = MutableStateFlow(initializer.user)
    val user: StateFlow<User> = _user.asStateFlow()

    private val _status = MutableStateFlow(Status.Loading)
    val status: StateFlow<Status> = _status.asStateFlow()

    // Reveal and selection live here, not in the pager page, so a swipe never loses or replays them.
    private val _selected = MutableStateFlow<Int?>(null)
    val selected: StateFlow<Int?> = _selected.asStateFlow()

    private val _revealed = MutableStateFlow(false)
    val revealed: StateFlow<Boolean> = _revealed.asStateFlow()

    /** Points and answered count of the current quiz for the current user. */
    private val _score = MutableStateFlow(0 to 0)
    val score: StateFlow<Pair<Int, Int>> = _score.asStateFlow()

    private var i = 1

    private val quizMutex = Mutex()
    private var quizJob: Job? = null
    private var loginJob: Job? = null
    private var translateJob: Job? = null
    private var updateJob: Job? = null
    private var updateMark: TimeMark? = null

    init {
        scope.launch {
            if (catalogMap.isEmpty()) {
                catalog()
            }
        }
        quizJob = scope.launch {
            try {
                console.log(file, "launch", "Should get cloud quiz")
                if (_subject.value != Initializer.DEFAULT &&
                    !(backend.exam?.exists(_subject.value) ?: false)
                ) {
                    console.log(file, "launch", "Validate subject")
                    intelligence.creator?.submit(_subject.value)?.result?.let {
                        if (it.isNotBlank()) _subject.value = it
                    }
                }
            } catch (ex: CancellationException) {
                throw ex
            } catch (ex: Throwable) {
                // A failed validation must not prevent the quiz from loading.
                console.log(file, "launch", ex.message)
            }
            try {
                quiz()
            } catch (ex: CancellationException) {
                throw ex
            } catch (ex: Throwable) {
                console.log(file, "launch", ex.message)
                if (_status.value == Status.Loading) _status.value = Status.Failed
            }
        }
    }

    private var catalogMap: Map<String, List<String>> = emptyMap()

    suspend fun all(): List<String> {
        return if (catalogMap.isNotEmpty()) {
            catalogMap.values.flatten().distinct()
        } else {
            catalog().values.flatten().distinct()
        }
    }

    suspend fun catalog(): Map<String, List<String>> {
        val isFresh = subjectsMark?.let { it.elapsedNow() < SUBJECTS_TTL } == true
        if (catalogMap.isEmpty() || !isFresh) {
            val fetched = backend.exam?.catalog().orEmpty()
            catalogMap = if (fetched.isNotEmpty()) fetched else Category.seeds()
            subjects = catalogMap.values.flatten().distinct()
            subjectsMark = TimeSource.Monotonic.markNow()
        }
        return catalogMap
    }

    private suspend fun board() {
        _trivia.value.id?.let { id ->
            backend.account?.players(id)?.let {
                _players.value = it
            }
        }
    }

    private fun refreshScore() {
        val board = _user.value.board(_trivia.value.id)
        _score.value = board.points to board.answered
    }

    /** Starts the quiz over; a null [level] keeps the difficulty already stored for this quiz. */
    fun first(level: Int? = null) {
        val trivia = _trivia.value
        if (level != null) _user.value.board(trivia.id).level = level
        trivia.mix()
        i = 1
        _revealed.value = false
        _selected.value = null
        _question.value = trivia.first(default)
        refreshScore()
        // TODO update cloud level
    }

    fun login(context: Any?, onAuthFailure: (String) -> Unit = {}) {
        if (loginJob?.isActive == true) return
        loginJob = scope.launch {
            try {
                _user.value = backend.account?.retrieve(context) { error ->
                    if (error.contains("insufficient permissions", ignoreCase = true))
                        onAuthFailure(strings().txAuthPermissionsFailure)
                    else
                        onAuthFailure(error)
                } ?: User(null, null, null)
                refreshScore()
            } catch (ex: CancellationException) {
                throw ex
            } catch (ex: Throwable) {
                console.log(file, ::login.name, ex.message)
                onAuthFailure(ex.message ?: strings().txAuthPermissionsFailure)
            }
        }
    }

    /**
     * Signs a returning member in silently. Suspends in the caller's scope, the screen's effect,
     * so the Activity [context] is never held past the screen by this retained presenter.
     */
    suspend fun member(context: Any?) {
        if (_user.value.id != null) return
        try {
            backend.account?.observe(context, _user.value) {
                scope.launch {
                    _user.value = it
                    refreshScore()
                }
            }
        } catch (ex: CancellationException) {
            throw ex
        } catch (ex: Throwable) {
            console.log(file, ::member.name, ex.message)
        }
    }

    fun select(index: Int) {
        if (_status.value == Status.Loaded && !_revealed.value) _selected.value = index
    }

    /** Reveals the answer and records it once; needs a selection, and a second call is a no-op. */
    fun reveal() {
        if (_status.value != Status.Loaded || _revealed.value) return
        val index = _selected.value ?: return
        val success = _question.value.value.answers.getOrNull(index)?.second ?: return
        _revealed.value = true
        record(success)
    }

    fun next() {
        val trivia = _trivia.value
        val answered = _user.value.board(trivia.id).scores.keys
        val shuffled = trivia.shuffled
        var question: IndexedValue<Ask>? = null
        while (question == null && i < shuffled.size) {
            val candidate = shuffled[i]
            i += 1
            if (!answered.contains(candidate.index.toString())) question = candidate
        }
        if (question != null) {
            _question.value = question
            _revealed.value = false
            _selected.value = null
        } else {
            // Every question is answered: start a new round (recording stays idempotent per question).
            first()
        }
    }

    /** Loads the quiz of the current subject; false on failure, keeping any quiz already shown. */
    suspend fun quiz(): Boolean = quizMutex.withLock { load() }

    fun retry() {
        if (quizJob?.isActive == true) return
        quizJob = scope.launch {
            try {
                quiz()
            } catch (ex: CancellationException) {
                throw ex
            } catch (ex: Throwable) {
                console.log(file, ::retry.name, ex.message)
                if (_status.value == Status.Loading) _status.value = Status.Failed
            }
        }
    }

    private suspend fun load(): Boolean {
        console.log(file, ::quiz.name, "Should get data")
        val previous = _status.value
        _status.value = Status.Loading
        val isLoaded = try {
            withTimeout(TIMEOUT) { fetch() }
        } catch (ex: TimeoutCancellationException) {
            console.log(file, ::quiz.name, "Timeout")
            false
        } catch (ex: CancellationException) {
            _status.value = previous
            throw ex
        } catch (ex: Throwable) {
            console.log(file, ::quiz.name, ex.message)
            false
        }
        _status.value = if (isLoaded || previous == Status.Loaded) Status.Loaded else Status.Failed
        if (isLoaded) {
            try {
                withTimeout(TIMEOUT) { board() }
            } catch (ex: TimeoutCancellationException) {
                console.log(file, ::board.name, "Timeout")
            } catch (ex: CancellationException) {
                throw ex
            } catch (ex: Throwable) {
                console.log(file, ::board.name, ex.message)
            }
        }
        return isLoaded
    }

    private suspend fun fetch(): Boolean {
        val exam = backend.exam
        val creator = intelligence.creator
        if (exam == null && creator == null) return true // nothing to load (preview)
        val subject = _subject.value
        val data = exam?.retrieve(subject, { data ->
            console.log(file, ::quiz.name, "Should append new data")
            creator?.append(data)?.let { ask ->
                data.questions = data.questions + ask
                data.id?.let { exam?.insert(it, ask) }
                console.log(file, ::quiz.name, "New answer generated")
            }
        }) { data ->
            intelligence.translator?.localize(data)
        }
        if (data != null) {
            if (data.questions.isEmpty()) return false
            publish(data)
            return true
        }
        console.log(file, ::quiz.name, "Will generate new data")
        val generated = creator?.generate(subject) { _user.value } ?: return false
        if (generated.questions.isEmpty()) return false
        try {
            generated.id = exam?.insert(generated)
        } catch (ex: CancellationException) {
            throw ex
        } catch (ex: Throwable) {
            // Still playable, but without an id the answers cannot be saved.
            console.log(file, ::quiz.name, ex.message)
        }
        publish(generated)
        if (language.code != "en") translate(generated)
        return true
    }

    private fun publish(trivia: Trivia) {
        trivia.user = { _user.value }
        _trivia.value = trivia
        first()
    }

    /** Applies the answer to the local state on the caller's thread, then saves it in the background. */
    private fun record(success: Boolean) {
        val id = _trivia.value.id ?: return
        val position = _question.value.index
        val user = _user.value
        val board = user.board(id)
        val key = position.toString()
        if (board.scores.containsKey(key)) return // first answer wins
        board.scores[key] = success
        user.quizzes[id] = board.points
        refreshScore()
        detached.launch {
            try {
                backend.exam?.update(id, position, success)
            } catch (ex: CancellationException) {
                throw ex
            } catch (ex: Throwable) {
                console.log(file, ::record.name, ex.message)
            }
            try {
                if (user.email != null) backend.account?.upload(user)
            } catch (ex: CancellationException) {
                throw ex
            } catch (ex: Throwable) {
                console.log(file, ::record.name, ex.message)
            }
        }
    }

    /** Runs on the presenter scope, so leaving the settings page cannot cancel it half-way. */
    suspend fun submit(subject: String, isValid: Boolean): Response<String> =
        scope.async { change(subject.trim(), isValid) }.await()

    private suspend fun change(subject: String, isValid: Boolean): Response<String> {
        val response = if (!isValid)
            intelligence.creator?.submit(subject)
        else
            Response(subject)

        val target = when {
            response == null -> subject
            response.isFailure -> return response
            else -> response.result?.takeIf { it.isNotBlank() }
                ?: return Response(exception = IllegalArgumentException(strings().tfSubjectError))
        }
        if (target != _subject.value) {
            val previous = _subject.value
            _subject.value = target
            if (!quiz()) {
                _subject.value = previous
                return Response(exception = IllegalStateException(strings().txAuthPermissionsFailure))
            }
        }
        return Response(target)
    }

    fun translate(trivia: Trivia) {
        if (translateJob?.isActive == true) return
        translateJob = scope.launch {
            try {
                if (language.code != "en") {
                    intelligence.translator?.localize(trivia)
                    trivia.refresh()
                    if (_trivia.value.id == trivia.id) {
                        _trivia.value = trivia.copy()
                        // Keep the position; swap the visible question only when it is not being answered.
                        val current = _question.value.index
                        trivia.shuffled.firstOrNull { it.index == current }?.let {
                            if (!_revealed.value) {
                                _question.value = it
                                _selected.value = null
                            }
                        }
                    }
                }
            } catch (ex: CancellationException) {
                throw ex
            } catch (ex: Throwable) {
                console.log(file, ::translate.name, ex.message)
            }
        }
    }

    fun update() {
        if (updateJob?.isActive == true) return
        if (updateMark?.let { it.elapsedNow() < UPDATE_INTERVAL } == true) return
        updateJob = scope.launch {
            try {
                withTimeout(TIMEOUT) { board() }
                updateMark = TimeSource.Monotonic.markNow()
            } catch (ex: TimeoutCancellationException) {
                console.log(file, ::update.name, "Timeout")
            } catch (ex: CancellationException) {
                throw ex
            } catch (ex: Throwable) {
                console.log(file, ::update.name, ex.message)
            }
        }
    }

    private companion object {
        val TIMEOUT = 60.seconds
        val SUBJECTS_TTL = 5.minutes
        val UPDATE_INTERVAL = 3.seconds
    }
}
