package com.tregz.quiz.compose.io

data class Response<T>(
    val result: T? = null,
    val exception: Exception? = null,
    val throwable: Throwable? = null) {

    /** True when a failure was captured, even one that carries no message. */
    val isFailure: Boolean
        get() = exception != null || throwable != null

    val error: String? = exception?.message
        ?: throwable?.message
        ?: (exception ?: throwable)?.let { it::class.simpleName ?: "Error" }
}
