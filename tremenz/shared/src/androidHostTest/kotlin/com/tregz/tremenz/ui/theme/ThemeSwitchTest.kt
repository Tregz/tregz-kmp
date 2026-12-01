package com.tregz.tremenz.ui.theme

import org.junit.Assert.assertEquals
import org.junit.Assert.assertNotEquals
import org.junit.Test

class ThemeSwitchTest {

    @Test
    fun nightModeUsesCrimsonToolbarAndCoralIcons() {
        val theme = ThemeSwitch(isNight = true, onToggle = null)

        assertEquals(TremenzMaroonCrimson, theme.toolbarColor)
        assertEquals(TremenzCoralBright, theme.onToolbarColor)
        assertEquals(theme.toolbarColor, toolbarColor(isNight = true))
        assertNotEquals(theme.toolbarColor, theme.onToolbarColor)
    }

    @Test
    fun dayModeUsesDayRedToolbarAndLightIcons() {
        val theme = ThemeSwitch(isNight = false, onToggle = null)

        assertEquals(TremenzDayRedContainer, theme.toolbarColor)
        assertEquals(TremenzDayOnRedContainer, theme.onToolbarColor)
        assertEquals(theme.toolbarColor, toolbarColor(isNight = false))
        assertNotEquals(theme.toolbarColor, theme.onToolbarColor)
    }
}
