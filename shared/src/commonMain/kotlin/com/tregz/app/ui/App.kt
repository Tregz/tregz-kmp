package com.tregz.app.ui

import androidx.compose.runtime.*
import com.tregz.app.di.IntelligenceShared
import com.tregz.app.di.logging
import com.tregz.compose.ui.Home
import com.tregz.compose.io.Initializer
import com.tregz.compose.io.model.User
import com.tregz.app.io.cloud.Cloud
import com.tregz.compose.io.Initializer.Companion.DEFAULT

@Composable
fun App(subject: String = DEFAULT) {
    val user = try {
        Cloud.account.current()
    } catch (ex: Exception) {
        logging.debug(Cloud::class.simpleName, "current user", ex.message)
        User(null, null, null)
    }

    Home(Initializer(subject, user), Cloud, IntelligenceShared())
}