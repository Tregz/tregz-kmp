package com.tregz.app.io.cloud

import com.tregz.compose.io.cloud.Account
import com.tregz.compose.io.cloud.Backend
import com.tregz.compose.io.cloud.Exam
import com.tregz.compose.io.cloud.Interpret
import com.tregz.compose.di.language
import com.tregz.compose.ai.Localized
import com.tregz.compose.di.console
import com.tregz.compose.er.Ask
import dev.gitlive.firebase.Firebase
import dev.gitlive.firebase.analytics.analytics
import dev.gitlive.firebase.auth.auth
import dev.gitlive.firebase.firestore.FieldPath
import dev.gitlive.firebase.firestore.firestore

object Cloud : Backend {

    private val file = Cloud::class.simpleName

    override val account: Account by lazy { Member() }
    override val exam: Exam by lazy { Interrogate() }
    override val interpret: Interpret by lazy { Localize() }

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