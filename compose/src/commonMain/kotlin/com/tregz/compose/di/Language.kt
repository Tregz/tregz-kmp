package com.tregz.compose.di

interface Language {
    val code: String
}

expect val language: Language