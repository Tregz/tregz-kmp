package com.tregz.quiz.compose.di

interface Platform {
    val name: String
}

expect val platform: Platform