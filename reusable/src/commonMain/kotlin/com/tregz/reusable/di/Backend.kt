package com.tregz.reusable.di

import com.tregz.reusable.er.Strings
import com.tregz.reusable.er.Trivia
import com.tregz.reusable.er.User

interface Backend {
    val account: Account?
    val exercise: Exercise?
    val interpret: Interpret?
    fun initialize(platform: String)
}

class BackendPreview : Backend {

    override val account: Account? = null
    override val exercise: Exercise? = null
    override val interpret: Interpret? = null

    override fun initialize(platform: String) {
        // do nothing
    }
}