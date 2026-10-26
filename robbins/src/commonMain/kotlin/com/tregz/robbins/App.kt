package com.tregz.robbins

import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.saveable.Saver
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.tooling.preview.Preview
import com.tregz.robbins.ui.Main
import com.tregz.robbins.ui.Theme
import com.tregz.robbins.ui.jerome.Jerome
import com.tregz.robbins.ui.terrence.Terrence

enum class Screen {
    Main, Terrence, Jerome
}

private val ScreenSaver = Saver<Screen, String>(
    save = { it.name },
    restore = { name -> Screen.entries.firstOrNull { it.name == name } ?: Screen.Main }
)

@Preview
@Composable
fun App(initialScreen: Screen = Screen.Main) {
    // Saveable so a configuration change or process restart keeps the visible screen.
    var currentScreen by rememberSaveable(stateSaver = ScreenSaver) { mutableStateOf(initialScreen) }
    App(screen = currentScreen, onNavigate = { currentScreen = it })
}

/** Controlled variant: the host owns the current screen, e.g. to keep the browser URL in sync. */
@Composable
fun App(screen: Screen, onNavigate: (Screen) -> Unit) {
    Theme(forest = screen == Screen.Main) {
        when (screen) {
            Screen.Main -> Main(onNavigate = onNavigate)
            Screen.Terrence -> Terrence(onBack = { onNavigate(Screen.Main) })
            Screen.Jerome -> Jerome(onBack = { onNavigate(Screen.Main) })
        }
    }
}
