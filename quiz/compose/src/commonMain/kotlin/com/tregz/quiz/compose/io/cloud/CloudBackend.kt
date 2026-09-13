package com.tregz.quiz.compose.io.cloud

interface CloudBackend {
    val account: CloudAccount?
    val exam: CloudExam?
    val interpret: CloudInterpret?
    fun initialize(platform: String)
}

class CloudBackendPreview : CloudBackend {

    override val account: CloudAccount? = null
    override val exam: CloudExam? = null
    override val interpret: CloudInterpret? = null

    override fun initialize(platform: String) {
        // do nothing
    }
}