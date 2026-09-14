package com.tregz.tremenz.ui.screen

import androidx.compose.ui.test.assertIsDisplayed
import androidx.compose.ui.test.assertIsOff
import androidx.compose.ui.test.assertIsOn
import androidx.compose.ui.test.hasText
import androidx.compose.ui.test.junit4.createAndroidComposeRule
import androidx.compose.ui.test.onNodeWithContentDescription
import androidx.compose.ui.test.onNodeWithText
import androidx.compose.ui.test.performClick
import androidx.test.ext.junit.runners.AndroidJUnit4
import com.tregz.tremenz.ui.MainActivity
import org.junit.Before
import org.junit.Rule
import org.junit.Test
import org.junit.runner.RunWith

@RunWith(AndroidJUnit4::class)
class ScreenAppDeviceTest {

    @get:Rule
    val composeTestRule = createAndroidComposeRule<MainActivity>()

    @Before
    fun dismissTermsDialogIfNeeded() {
        val agreeNode = composeTestRule.onNode(hasText("Agree"))
        try {
            agreeNode.assertIsDisplayed()
            agreeNode.performClick()
            composeTestRule.waitForIdle()
        } catch (_: Throwable) {
            // Dialog was not shown, continue
        }
    }

    @Test
    fun testBottomNavigationBarRendersBothTabs() {
        composeTestRule.onNodeWithText("Playlists").assertIsDisplayed()
        composeTestRule.onNodeWithText("Tracks").assertIsDisplayed()
    }

    @Test
    fun testPlaylistsTabElements() {
        // Ensure Playlists tab is selected
        composeTestRule.onNodeWithText("Playlists").performClick()
        composeTestRule.waitForIdle()

        // Verify Audio Only toggle and section headers exist
        composeTestRule.onNodeWithText("Audio only").assertIsDisplayed()
        composeTestRule.onNodeWithText("Apero").assertIsDisplayed()
        composeTestRule.onNodeWithText("Bistro").assertIsDisplayed()
        composeTestRule.onNodeWithText("Club").assertIsDisplayed()
    }

    @Test
    fun testTabSwitchingBetweenPlaylistsAndTracks() {
        // Switch to Tracks tab
        composeTestRule.onNodeWithText("Tracks").performClick()
        composeTestRule.waitForIdle()

        // Audio-only toggle belongs only to Playlists tab, should not exist on Tracks tab
        composeTestRule.onNodeWithText("Audio only").assertDoesNotExist()

        // Switch back to Playlists tab
        composeTestRule.onNodeWithText("Playlists").performClick()
        composeTestRule.waitForIdle()

        // Audio-only toggle is back
        composeTestRule.onNodeWithText("Audio only").assertIsDisplayed()
    }

    @Test
    fun testCollapsibleCategorySection() {
        composeTestRule.onNodeWithText("Playlists").performClick()
        composeTestRule.waitForIdle()

        // Initially Apero section header is displayed
        composeTestRule.onNodeWithText("Apero").assertIsDisplayed()

        // Click Apero header to toggle collapse/expand
        composeTestRule.onNodeWithText("Apero").performClick()
        composeTestRule.waitForIdle()

        // Click again to expand
        composeTestRule.onNodeWithText("Apero").performClick()
        composeTestRule.waitForIdle()

        composeTestRule.onNodeWithText("Apero").assertIsDisplayed()
    }
}
