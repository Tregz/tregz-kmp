package com.tregz.tremenz.ui.screen

import androidx.compose.ui.test.assertIsDisplayed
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
    fun testNavigationIsHiddenWithASingleRoute() {
        // Android offers Mixes only, so there is nothing to switch between.
        composeTestRule.onNodeWithText("Edits").assertDoesNotExist()
        composeTestRule.onNodeWithText("Chans").assertDoesNotExist()
    }

    @Test
    fun testMixesScreenElements() {
        // On Android, Audio only lives in Settings; Mixes shows the category headers.
        composeTestRule.onNodeWithText("Audio only").assertDoesNotExist()
        composeTestRule.onNodeWithText("Apero").assertIsDisplayed()
        composeTestRule.onNodeWithText("Bistro").assertIsDisplayed()
        composeTestRule.onNodeWithText("Club").assertIsDisplayed()
    }

    @Test
    fun testSettingsScreenNavigation() {
        composeTestRule.onNodeWithContentDescription("Settings").performClick()
        composeTestRule.waitForIdle()

        composeTestRule.onNodeWithText("Settings").assertIsDisplayed()
        composeTestRule.onNodeWithText("Audio only").assertDoesNotExist()
        composeTestRule.onNodeWithText("Share").assertIsDisplayed()
        composeTestRule.onNodeWithText("Tremenz website").assertIsDisplayed()

        composeTestRule.onNodeWithContentDescription("Back").performClick()
        composeTestRule.waitForIdle()

        composeTestRule.onNodeWithText("Apero").assertIsDisplayed()
    }

    @Test
    fun testCollapsibleCategorySection() {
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
