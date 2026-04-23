package com.tregz.app.io.cloud

import com.tregz.compose.io.cloud.Account
import com.tregz.compose.io.cloud.Backend
import com.tregz.compose.io.cloud.Exam
import com.tregz.compose.io.cloud.Interpret
import com.tregz.compose.di.language
import com.tregz.compose.ai.Localized
import dev.gitlive.firebase.Firebase
import dev.gitlive.firebase.analytics.analytics
import dev.gitlive.firebase.auth.auth
import dev.gitlive.firebase.firestore.FieldPath
import dev.gitlive.firebase.firestore.firestore

object Cloud : Backend {

    private val file = Cloud::class.simpleName

    override val account: Account by lazy { Member() }
    override val interpret: Interpret by lazy { Localize() }
    override val exam: Exam by lazy { Interrogate() }

    override fun initialize(platform: String) {
        try {
            Firebase.analytics.logEvent("App", mapOf(
                "Platform" to platform,
                "Language" to language.code
            ))
        } catch (ex: Exception) {
            // Firebase may not be initialized
            println(ex.message)
        }
    }

    suspend fun localize(id: String, data: List<Localized>) {
        if (Firebase.auth.currentUser == null) Firebase.auth.signInAnonymously()
        val collection = Firebase.firestore.collection("quizzes")
        val path = FieldPath("strings", language.code)
        collection.document(id).update(path  to data)
    }
}