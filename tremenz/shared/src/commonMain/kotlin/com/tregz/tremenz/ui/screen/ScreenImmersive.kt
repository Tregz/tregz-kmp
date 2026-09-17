package com.tregz.tremenz.ui.screen

/**
 * True when rotating to landscape should hand the whole viewport to playback.
 *
 * Handheld targets do. A browser window is landscape almost all of the time, so the Web shell would
 * otherwise never show its navigation at all — there it keeps the scaffold and plays inline.
 */
expect fun isImmersiveLandscape(): Boolean
