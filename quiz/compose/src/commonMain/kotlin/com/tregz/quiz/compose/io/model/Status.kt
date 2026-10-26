package com.tregz.quiz.compose.io.model

/** Lifecycle of the quiz the presenter is loading: never left at [Loading] forever. */
enum class Status {
    Loading,
    Loaded,
    Failed,
}
