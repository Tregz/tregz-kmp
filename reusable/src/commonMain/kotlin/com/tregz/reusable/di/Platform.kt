package com.tregz.reusable.di

interface Platform {
    val name: String
}

expect val platform: Platform