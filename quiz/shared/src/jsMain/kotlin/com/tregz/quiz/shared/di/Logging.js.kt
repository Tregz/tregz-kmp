package com.tregz.quiz.shared.di

import com.tregz.quiz.compose.di.console

class LoggingJS : Logging {

    override fun debug(file: String?, function: String, message: String?) {
        console.log(file, function, message)
    }
}

actual val logging: Logging = LoggingJS()