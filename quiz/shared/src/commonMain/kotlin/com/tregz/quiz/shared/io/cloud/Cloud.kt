package com.tregz.quiz.shared.io.cloud

import com.tregz.quiz.compose.io.cloud.CloudAccount
import com.tregz.quiz.compose.io.cloud.CloudBackend
import com.tregz.quiz.compose.io.cloud.CloudExam
import com.tregz.quiz.compose.io.cloud.CloudInterpret
import com.tregz.quiz.compose.di.language
import com.tregz.quiz.compose.di.console
import dev.gitlive.firebase.Firebase
import dev.gitlive.firebase.analytics.analytics

object Cloud : CloudBackend {

    private val file = Cloud::class.simpleName

    override val account: CloudAccount by lazy { CloudMember() }
    override val exam: CloudExam by lazy { CloudInterrogate() }
    override val interpret: CloudInterpret by lazy { CloudLocalize() }

    override fun initialize(platform: String) {
        try {
            Firebase.analytics.logEvent("App", mapOf(
                "Platform" to platform,
                "Language" to language.code
            ))
        } catch (ex: Exception) {
            // Firebase may not be initialized
            console.log(file, ::initialize.name, ex.message)
        }
    }
}