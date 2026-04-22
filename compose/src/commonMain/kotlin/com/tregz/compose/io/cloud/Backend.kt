package com.tregz.compose.io.cloud

interface Backend {
    val account: Account?
    val exam: Exam?
    val interpret: Interpret?
    fun initialize(platform: String)
}

class BackendPreview : Backend {

    override val account: Account? = null
    override val exam: Exam? = null
    override val interpret: Interpret? = null

    override fun initialize(platform: String) {
        // do nothing
    }
}