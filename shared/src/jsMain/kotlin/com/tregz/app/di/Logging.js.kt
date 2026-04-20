package com.tregz.app.di

import com.tregz.reusable.di.console

class LoggingJS : Logging {

    override fun log(file: String?, function: String, message: String?) {
        console.log(file, function, message)
    }
}

actual val logging: Logging = LoggingJS()