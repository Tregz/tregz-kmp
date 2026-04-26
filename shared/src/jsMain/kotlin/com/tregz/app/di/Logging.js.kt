package com.tregz.app.di

import com.tregz.compose.di.console

class LoggingJS : Logging {

    override fun debug(file: String?, function: String, message: String?) {
        console.log(file, function, message)
    }
}

actual val logging: Logging = LoggingJS()