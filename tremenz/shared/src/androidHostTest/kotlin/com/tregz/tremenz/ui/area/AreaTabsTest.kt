package com.tregz.tremenz.ui.area

import androidx.compose.ui.unit.dp
import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test

/**
 * The geometry and the click semantics behind expanding tab content over the persistent player on
 * wide screens. Pure layout arithmetic, so it runs on the host JVM without a composition.
 */
class AreaTabsTest {

    // A landscape phone / short browser window: the 16:9 player alone is taller than the viewport.
    private val wideWidth = 720.dp
    private val wideHeight = 400.dp

    // A portrait handset, where the player leaves plenty of room underneath.
    private val tallWidth = 400.dp
    private val tallHeight = 800.dp

    @Test
    fun playerHeightIsNineSixteenthsOfWidth() {
        assertEquals(405f, playerHeight(wideWidth, hasPlayer = true).value, 0.01f)
        assertEquals(225f, playerHeight(tallWidth, hasPlayer = true).value, 0.01f)
    }

    @Test
    fun playerHeightIsConstrainedByViewportHeight() {
        assertEquals(wideHeight.value, playerHeight(wideWidth, hasPlayer = true, viewportHeight = wideHeight).value, 0.01f)
        assertEquals(225f, playerHeight(tallWidth, hasPlayer = true, viewportHeight = tallHeight).value, 0.01f)
    }

    @Test
    fun playerHeightIsZeroWhenPlayerIsNotMounted() {
        assertEquals(0f, playerHeight(wideWidth, hasPlayer = false).value, 0.01f)
    }

    @Test
    fun wideViewportLeavesNoRoomForTabContent() {
        val available = tabContentHeight(wideWidth, wideHeight, hasPlayer = true)

        assertEquals(0f, available.value, 0.01f)
    }

    @Test
    fun tallViewportLeavesRoomForTabContent() {
        val available = tabContentHeight(tallWidth, tallHeight, hasPlayer = true)

        assertEquals(575f, available.value, 0.01f)
    }

    @Test
    fun tabContentTakesTheWholeViewportWithoutAPlayer() {
        val available = tabContentHeight(wideWidth, wideHeight, hasPlayer = false)

        assertEquals(wideHeight.value, available.value, 0.01f)
    }

    @Test
    fun tabIsConstrainedOnlyBelowTheMinimumVisibleHeight() {
        assertTrue(
            "720x400 leaves the tab nothing, so it must be able to expand",
            isTabConstrained(
                availableTabHeight = tabContentHeight(wideWidth, wideHeight, hasPlayer = true),
                hasPlayer = true
            )
        )
        assertFalse(
            "400x800 leaves 575dp for the tab, well over the threshold",
            isTabConstrained(
                availableTabHeight = tabContentHeight(tallWidth, tallHeight, hasPlayer = true),
                hasPlayer = true
            )
        )
    }

    @Test
    fun theMinimumVisibleHeightIsOneHundredAndEightyDp() {
        assertEquals(180f, MinTabHeight.value, 0.01f)
    }

    @Test
    fun exactlyTheMinimumVisibleHeightIsNotConstrained() {
        assertFalse(isTabConstrained(MinTabHeight, hasPlayer = true))
        assertTrue(isTabConstrained(MinTabHeight - 1.dp, hasPlayer = true))
    }

    @Test
    fun withoutAPlayerThereIsNothingToExpandOver() {
        assertFalse(isTabConstrained(0.dp, hasPlayer = false))
    }

    @Test
    fun clickingTheSelectedTabTogglesTheOverlayWhenExpandable() {
        val expanded = nextTabExpanded(canExpand = true, isExpanded = false, isSameTab = true)
        assertTrue("First click on the selected tab lifts it over the player", expanded)

        val collapsed = nextTabExpanded(canExpand = true, isExpanded = true, isSameTab = true)
        assertFalse("Clicking it again drops it back to reveal the player", collapsed)
    }

    @Test
    fun clickingAnotherTabRevealsWhenCollapsedAndPreservesExpansionWhenExpandable() {
        assertTrue("Clicking another tab when collapsed reveals the tab", nextTabExpanded(canExpand = true, isExpanded = false, isSameTab = false))
        assertTrue("Clicking another tab when expanded stays revealed", nextTabExpanded(canExpand = true, isExpanded = true, isSameTab = false))
    }

    @Test
    fun nonExpandableTabsNavigateWithoutOverlaying() {
        assertFalse(nextTabExpanded(canExpand = false, isExpanded = false, isSameTab = true))
        assertFalse(nextTabExpanded(canExpand = false, isExpanded = true, isSameTab = true))
        assertFalse(nextTabExpanded(canExpand = false, isExpanded = false, isSameTab = false))
        assertFalse(nextTabExpanded(canExpand = false, isExpanded = true, isSameTab = false))
    }

    @Test
    fun collapsedContentIsInsetBelowThePlayer() {
        val height = playerHeight(wideWidth, hasPlayer = true)

        assertEquals(height.value, tabTopPadding(height, isExpanded = false).value, 0.01f)
    }

    @Test
    fun collapsedConstrainedContentRetractsToViewportHeight() {
        val height = playerHeight(wideWidth, hasPlayer = true)

        assertEquals(
            wideHeight.value,
            tabTopPadding(height, isExpanded = false, isConstrained = true, collapsedPadding = wideHeight).value,
            0.01f
        )
    }

    @Test
    fun expandedContentStartsAtTheTopOfTheViewport() {
        val height = playerHeight(wideWidth, hasPlayer = true)

        assertEquals(0f, tabTopPadding(height, isExpanded = true).value, 0.01f)
        assertEquals(0f, tabTopPadding(height, isExpanded = true, isConstrained = true, collapsedPadding = wideHeight).value, 0.01f)
    }

    @Test
    fun searchingCoversThePlayerEvenWhenTheTabIsNotConstrained() {
        // A tall phone never constrains the tab, yet the keyboard leaves room for one result.
        assertTrue(isTabOverPlayer(hasPlayer = true, isExpanded = false, isConstrained = false, isSearching = true))
        assertFalse(isTabOverPlayer(hasPlayer = true, isExpanded = false, isConstrained = false, isSearching = false))
    }

    @Test
    fun tabClickCoversThePlayerOnlyWhenConstrained() {
        assertTrue(isTabOverPlayer(hasPlayer = true, isExpanded = true, isConstrained = true, isSearching = false))
        assertFalse(isTabOverPlayer(hasPlayer = true, isExpanded = true, isConstrained = false, isSearching = false))
    }

    @Test
    fun nothingCoversAPlayerThatIsNotMounted() {
        assertFalse(isTabOverPlayer(hasPlayer = false, isExpanded = true, isConstrained = true, isSearching = true))
    }

    @Test
    fun expandingNeverChangesThePlayersOwnHeight() {
        // The invariant the whole feature rests on: the overlay moves, the player does not. Its
        // height is a function of the viewport width alone, with no expansion term in it.
        val collapsed = playerHeight(wideWidth, hasPlayer = true)
        val expanded = playerHeight(wideWidth, hasPlayer = true)

        assertEquals(collapsed.value, expanded.value, 0f)
        assertEquals(wideWidth.value * 9f / 16f, collapsed.value, 0.01f)
    }
}
