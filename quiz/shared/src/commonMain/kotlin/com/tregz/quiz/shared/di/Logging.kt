package com.tregz.quiz.shared.di

interface Logging {
    fun debug(file: String?, function: String, message: String?)
}

expect val logging: Logging