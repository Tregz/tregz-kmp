package com.tregz.quiz.compose.ai

import com.tregz.quiz.compose.io.Retain
import com.tregz.quiz.compose.io.cloud.CloudBackend
import com.tregz.quiz.compose.di.console
import com.tregz.quiz.compose.di.language
import com.tregz.quiz.compose.di.platform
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

    init {
        backend.initialize(platform.name)
        scope.launch {
            try {
                if (language.code != "en") {
                    backend.interpret?.retrieve()?.let {
                        _strings.value = it
                        console.log(file, ::launch.name, "Cloud strings")
                    } ?: run {
                        intelligence.translator?.generate()?.let {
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
            } catch (ex: Throwable) {
                console.log(file, ::launch.name, ex.message)
            }
        }
    }
}