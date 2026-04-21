package com.tregz.compose.io

import com.tregz.compose.di.Intelligence
import com.tregz.reusable.di.Backend
import com.tregz.reusable.di.console
import com.tregz.reusable.di.language
import com.tregz.reusable.di.platform
import com.tregz.reusable.er.Strings
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.launch

class Resources(
    private val backend: Backend,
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
            } catch (ex: Throwable) {
                console.log(file, ::launch.name, ex.message)
            }
        }
    }
}