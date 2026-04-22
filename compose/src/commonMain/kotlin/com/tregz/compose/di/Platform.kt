package com.tregz.compose.di

interface Platform {
    val name: String
}

expect val platform: Platform