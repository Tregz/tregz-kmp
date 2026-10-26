package com.tregz.quiz.shared.ui

import androidx.compose.runtime.Composable
import androidx.compose.runtime.remember
import com.tregz.quiz.shared.di.IntelligenceShared
import com.tregz.quiz.shared.di.logging
import com.tregz.quiz.compose.ui.Home
import com.tregz.quiz.compose.io.Initializer
import com.tregz.quiz.compose.io.model.User
import com.tregz.quiz.shared.io.cloud.Cloud
import com.tregz.quiz.compose.io.Initializer.Companion.DEFAULT

@Composable
fun App(subject: String = DEFAULT) {
    // Built once per subject: recomposition must not recreate the initializer or the AI clients.
    val initializer = remember(subject) {
        val user = try {
            Cloud.account.current()
        } catch (ex: Exception) {
            logging.debug(Cloud::class.simpleName, "current user", ex.message)
            User(null, null, null)
        }
        Initializer(subject, user)
    }
    val intelligence = remember { IntelligenceShared() }

    Home(initializer, Cloud, intelligence)
}
