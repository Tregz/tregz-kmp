package com.tregz.app.ui

import androidx.compose.runtime.*
import com.tregz.app.di.IntelligenceShared
import com.tregz.compose.di.runtime
import com.tregz.compose.ui.Home
import com.tregz.reusable.er.Initializer
import com.tregz.reusable.er.User
import com.tregz.reusable.di.console
import com.tregz.app.io.Cloud
import com.tregz.reusable.er.Initializer.Companion.DEFAULT

@Composable
fun App(subject: String = DEFAULT) {
    val user = try {
        Cloud.current()
    } catch (ex: Exception) {
        console.log(Cloud::class.simpleName, "current user", ex.message)
        User(null, null, null)
    }

    Home(Initializer(subject, user), Cloud, IntelligenceShared())
}