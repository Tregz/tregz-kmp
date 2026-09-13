package com.tregz.quiz.compose.di

interface Console {
    fun log(file: String?, function: String, message: String?)
}

expect val console: Console