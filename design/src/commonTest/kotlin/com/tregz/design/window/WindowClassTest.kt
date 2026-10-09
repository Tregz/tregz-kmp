package com.tregz.design.window

import androidx.compose.ui.unit.dp
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertTrue

class WindowClassTest {

    @Test
    fun widthFollowsTheMaterialBoundaries() {
        assertEquals(WindowWidth.Compact, windowWidthOf(599.dp))
        assertEquals(WindowWidth.Medium, windowWidthOf(600.dp))
        assertEquals(WindowWidth.Medium, windowWidthOf(839.dp))
        assertEquals(WindowWidth.Expanded, windowWidthOf(840.dp))
        assertEquals(WindowWidth.Expanded, windowWidthOf(1199.dp))
        assertEquals(WindowWidth.Large, windowWidthOf(1200.dp))
    }

    @Test
    fun heightFollowsTheMaterialBoundaries() {
        assertEquals(WindowHeight.Compact, windowHeightOf(479.dp))
        assertEquals(WindowHeight.Medium, windowHeightOf(480.dp))
        assertEquals(WindowHeight.Medium, windowHeightOf(899.dp))
        assertEquals(WindowHeight.Expanded, windowHeightOf(900.dp))
    }

    @Test
    fun phoneLandscapeHasNeitherRailNorTwoPanes() {
        val phone = windowClassOf(800.dp, 360.dp)
        assertFalse(phone.hasRail)
        assertFalse(phone.hasTwoPanes)
    }

    @Test
    fun tabletGetsRailAndTwoPanes() {
        val tablet = windowClassOf(1280.dp, 800.dp)
        assertTrue(tablet.hasRail)
        assertTrue(tablet.hasTwoPanes)
    }

    @Test
    fun mediumWindowHasRailButNotTwoPanes() {
        val medium = windowClassOf(700.dp, 900.dp)
        assertTrue(medium.hasRail)
        assertFalse(medium.hasTwoPanes)
    }
}
