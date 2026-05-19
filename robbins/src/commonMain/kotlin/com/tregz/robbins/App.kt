package com.tregz.robbins

import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.tooling.preview.Preview
import com.tregz.robbins.ui.Main
import com.tregz.robbins.ui.Theme
import com.tregz.robbins.ui.jerome.Jerome
import com.tregz.robbins.ui.terrence.Terrence

enum class Screen {
    Main, Terrence, Jerome
}

@Preview
@Composable
fun App(initialScreen: Screen = Screen.Main) {
    var currentScreen by remember { mutableStateOf(initialScreen) }

    Theme {
        when (currentScreen) {
            Screen.Main -> Main(onNavigate = { currentScreen = it })
            Screen.Terrence -> Terrence(onBack = { currentScreen = Screen.Main })
            Screen.Jerome -> Jerome(onBack = { currentScreen = Screen.Main })
        }
    }
}