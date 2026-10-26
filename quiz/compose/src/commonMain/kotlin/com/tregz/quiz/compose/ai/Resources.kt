package com.tregz.quiz.compose.ai

import com.tregz.quiz.compose.io.Retain
import com.tregz.quiz.compose.io.cloud.CloudBackend
import com.tregz.quiz.compose.di.console
import com.tregz.quiz.compose.di.language
import com.tregz.quiz.compose.di.platform
import kotlinx.coroutines.CancellationException
import kotlinx.coroutines.Job
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.launch

class Resources(
    private val backend: CloudBackend,
    private val intelligence: Intelligence
) : Retain() {
    private val file = Resources::class.simpleName

    private val _strings = MutableStateFlow(Strings.instance)
    val strings: StateFlow<Strings> = _strings.asStateFlow()

    private var job: Job? = null

    init {
        try {
            backend.initialize(platform.name)
        } catch (ex: Exception) {
            console.log(file, "initialize", ex.message)
        }
        retry()
    }

    /** Fetches the translated strings; a no-op in English, once they are in, or while a fetch runs. */
    fun retry() {
        if (language.code == "en" || _strings.value !== Strings.instance || job?.isActive == true) return
        job = scope.launch {
            try {
                backend.interpret?.retrieve()?.let {
                    _strings.value = Strings.withDefaults(it)
                    console.log(file, "launch", "Cloud strings")
                } ?: run {
                    intelligence.translator?.generate()?.let {
                        _strings.value = Strings.withDefaults(it)
                        detached.launch {
                            try {
                                backend.interpret?.upload(it)
                            } catch (ex: CancellationException) {
                                throw ex
                            } catch (ex: Throwable) {
                                console.log(file, "launch", ex.message)
                            }
                        }
                    }
                }
            } catch (ex: CancellationException) {
                throw ex
            } catch (ex: Throwable) {
                console.log(file, "launch", ex.message)
            }
        }
    }
}
