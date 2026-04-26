package com.tregz.app.di

interface Logging {
    fun debug(file: String?, function: String, message: String?)
}

expect val logging: Logging