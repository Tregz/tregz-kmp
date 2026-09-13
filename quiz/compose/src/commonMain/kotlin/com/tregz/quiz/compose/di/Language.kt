package com.tregz.quiz.compose.di

interface Language {
    val code: String
}

expect val language: Language