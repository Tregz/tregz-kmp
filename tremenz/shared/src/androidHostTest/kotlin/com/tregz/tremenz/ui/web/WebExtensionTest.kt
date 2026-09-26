package com.tregz.tremenz.ui.web

import org.junit.Assert.assertTrue
import org.junit.Test

class WebExtensionTest {

    @Test
    fun testBuildYouTubeHtmlContainsRequiredConfiguration() {
        val testVideoId = "3C8meRrrSDg"
        val html = buildYouTubeHtml(testVideoId)

        // Viewport and styling assertions
        assertTrue("HTML should have viewport meta tag", html.contains("name=\"viewport\""))
        assertTrue("HTML should enforce fixed positioning on player", html.contains("position:fixed !important"))
        assertTrue("HTML should enforce 100% width on player", html.contains("width:100% !important"))
        assertTrue("HTML should enforce 100% height on player", html.contains("height:100% !important"))
        assertTrue("HTML should enforce black background", html.contains("background:#000000"))

        // YouTube IFrame API assertions
        assertTrue("HTML should import YouTube iframe API", html.contains("https://www.youtube.com/iframe_api"))
        assertTrue("HTML should contain videoId", html.contains("videoId: '$testVideoId'"))
        assertTrue("HTML should contain authorized origin", html.contains("'origin': 'https://miksing.com'"))
        assertTrue("HTML should have enablejsapi enabled", html.contains("'enablejsapi': 1"))
        assertTrue("HTML should have autoplay enabled", html.contains("'autoplay': 1"))

        // Control functions assertions
        assertTrue("HTML should define playVideo function", html.contains("function playVideo()"))
        assertTrue("HTML should define pauseVideo function", html.contains("function pauseVideo()"))
        assertTrue("HTML should define loadVideo function", html.contains("function loadVideo(id)"))

        // Android Bridge communication assertions
        assertTrue("HTML should invoke AndroidBridge on state change", html.contains("window.AndroidBridge.onPlayerStateChange"))
        assertTrue("HTML should invoke AndroidBridge on error", html.contains("window.AndroidBridge.onPlayerError"))
        assertTrue("HTML should invoke AndroidBridge onEnding", html.contains("window.AndroidBridge.onEnding"))
        assertTrue("HTML should invoke AndroidBridge onAdDetected", html.contains("window.AndroidBridge.onAdDetected"))

        // Continuous mix & ad check assertions
        assertTrue("HTML should define checkCountdown function", html.contains("function checkCountdown()"))
        assertTrue("HTML should define checkAdvertisement function", html.contains("function checkAdvertisement()"))
        assertTrue("HTML should check remaining duration under 10 seconds", html.contains("vLength - present < 10"))

        // Dual-deck and crossfade assertions
        assertTrue("HTML should contain dual deck elements player_1 and player_2", html.contains("id=\"player_1\"") && html.contains("id=\"player_2\""))
        assertTrue("HTML should define fader_In function", html.contains("function fader_In()"))
        assertTrue("HTML should define faderOut function", html.contains("function faderOut()"))
        assertTrue("HTML should define startCrossFade function", html.contains("function startCrossFade()"))
        assertTrue("HTML should define setContinuousMix function", html.contains("function setContinuousMix(enabled)"))
    }
}
