package com.tregz.compose.di

import android.content.ClipData
import androidx.compose.ui.platform.toClipEntry

actual fun String.toClipEntry() =
    ClipData.newPlainText(this, this).toClipEntry()