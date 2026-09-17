package com.tregz.tremenz.ui.theme

import android.os.Build
import androidx.compose.material3.ColorScheme
import androidx.compose.material3.dynamicDarkColorScheme
import androidx.compose.material3.dynamicLightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.platform.LocalContext
import com.tregz.tremenz.io.build.BuildUtil

@Composable
actual fun dynamicColorScheme(darkTheme: Boolean): ColorScheme? {
    if (BuildUtil.getSdkVersion() < Build.VERSION_CODES.S) return null
    val context = LocalContext.current
    return if (darkTheme) dynamicDarkColorScheme(context) else dynamicLightColorScheme(context)
}
