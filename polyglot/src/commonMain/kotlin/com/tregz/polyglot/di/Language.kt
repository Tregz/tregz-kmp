package com.tregz.polyglot.di

interface Language {
    val code: String
}

expect val language: Language
