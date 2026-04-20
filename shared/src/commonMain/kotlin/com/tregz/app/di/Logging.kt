package com.tregz.app.di

interface Logging {
    fun log(file: String?, function: String, message: String?)
}

expect val logging: Logging