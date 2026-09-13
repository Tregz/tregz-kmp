package com.tregz.quiz.compose.di

class ConsoleJS : Console {
    override fun log(file: String?, function: String, message: String?) {
        println("$file|$function|${message ?: "Undefined"}")
    }
}

actual val console: Console = ConsoleJS()