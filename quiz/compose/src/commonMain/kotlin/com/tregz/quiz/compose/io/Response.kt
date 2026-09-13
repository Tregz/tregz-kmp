package com.tregz.quiz.compose.io

data class Response<T>(
    val result: T? = null,
    val exception: Exception? = null,
    val throwable: Throwable? = null) {
    val error = exception?.message ?: throwable?.message
}