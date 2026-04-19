package com.tregz.reusable.er

data class Initializer(
    val subject: String = DEFAULT,
    val user: User = User(null, null, null)) {

    companion object {
        const val DEFAULT = "The Beatles"
    }
}