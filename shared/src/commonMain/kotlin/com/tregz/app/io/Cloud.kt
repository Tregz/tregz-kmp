package com.tregz.app.io

import com.tregz.app.di.logging
import com.tregz.reusable.di.Account
import com.tregz.reusable.di.Backend
import com.tregz.reusable.di.Exercise
import com.tregz.reusable.di.Interpret
import com.tregz.reusable.di.language
import com.tregz.reusable.er.Ask
import com.tregz.reusable.er.Localized
import com.tregz.reusable.er.Trivia
import dev.gitlive.firebase.Firebase
import dev.gitlive.firebase.analytics.analytics
import dev.gitlive.firebase.auth.auth
import dev.gitlive.firebase.firestore.FieldPath
import dev.gitlive.firebase.firestore.firestore

object Cloud : Backend {

    private val file = Cloud::class.simpleName

    override val account: Account by lazy { Member() }
    override val interpret: Interpret by lazy { Localize() }
    override val exercise: Exercise by lazy { Interrogate() }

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