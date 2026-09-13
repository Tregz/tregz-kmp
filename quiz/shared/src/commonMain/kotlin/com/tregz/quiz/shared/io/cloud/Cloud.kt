package com.tregz.quiz.shared.io.cloud

import com.tregz.quiz.compose.io.cloud.CloudAccount
import com.tregz.quiz.compose.io.cloud.CloudBackend
import com.tregz.quiz.compose.io.cloud.CloudExam
import com.tregz.quiz.compose.io.cloud.CloudInterpret
import com.tregz.quiz.compose.di.language
import com.tregz.quiz.compose.ai.Localized
import com.tregz.quiz.compose.di.console
import com.tregz.quiz.compose.io.model.Ask
import dev.gitlive.firebase.Firebase
import dev.gitlive.firebase.analytics.analytics
import dev.gitlive.firebase.auth.auth
import dev.gitlive.firebase.firestore.FieldPath
import dev.gitlive.firebase.firestore.firestore

object Cloud : CloudBackend {

    private val file = Cloud::class.simpleName

    override val account: CloudAccount by lazy { Member() }
    override val exam: CloudExam by lazy { Interrogate() }
    override val interpret: CloudInterpret by lazy { Localize() }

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