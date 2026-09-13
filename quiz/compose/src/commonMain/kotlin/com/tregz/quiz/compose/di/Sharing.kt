package com.tregz.quiz.compose.di

import androidx.compose.ui.platform.ClipEntry

expect fun String.toClipEntry(): ClipEntry

expect fun share(text: String, context: Any? = null)

expect fun openInBrowser(url: String, context: Any? = null)