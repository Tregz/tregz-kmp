package com.tregz.tremenz.ui.screen

import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.material3.PrimaryScrollableTabRow
import androidx.compose.material3.Tab
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import com.tregz.tremenz.ui.label.LabelKey
import com.tregz.tremenz.ui.label.labelText
import com.tregz.tremenz.ui.theme.OxaniumFamily
import com.tregz.tremenz.ui.page.PageAbout
import com.tregz.tremenz.ui.page.PageContact
import com.tregz.tremenz.ui.page.PageNews
import com.tregz.tremenz.ui.page.PagePhotos

/** Aspect ratio the persistent player is laid out at, whatever the viewport shape. */
private const val PLAYER_ASPECT = 16f / 9f

/**
 * Height tab content needs before it is worth browsing where it sits, under the player.
 *
 * Below this, a tab has to be able to slide over the player to be usable at all.
 */
val MinTabHeight: Dp = 180.dp

/**
 * Height the persistent player occupies at [viewportWidth], or zero when it is not mounted.
 *
 * Constrained by [viewportHeight] so the player stays between the top and bottom toolbars.
 */
fun playerHeight(
    viewportWidth: Dp,
    viewportHeight: Dp = Dp.Infinity,
    hasPlayer: Boolean
): Dp = if (hasPlayer) {
    (viewportWidth / PLAYER_ASPECT).coerceAtMost(viewportHeight)
} else 0.dp

fun playerHeight(viewportWidth: Dp, hasPlayer: Boolean): Dp =
    playerHeight(viewportWidth, Dp.Infinity, hasPlayer)

/** Height left for tab content once the player has taken its slice of [viewportHeight]. */
fun tabContentHeight(viewportWidth: Dp, viewportHeight: Dp, hasPlayer: Boolean): Dp =
    (viewportHeight - playerHeight(viewportWidth, viewportHeight, hasPlayer)).coerceAtLeast(0.dp)

/**
 * True when tab content is too short to browse in place and clicking a tab should expand it over
 * the player instead. Without a player there is nothing to overlay, so it never applies.
 */
fun isTabConstrained(
    availableTabHeight: Dp,
    hasPlayer: Boolean,
    minTabHeight: Dp = MinTabHeight
): Boolean = hasPlayer && availableTabHeight < minTabHeight

/**
 * Expansion state a tab click lands on.
 *
 * Re-clicking the tab that is already selected toggles expansion (collapsing or expanding the
 * overlay); selecting another tab reveals it when collapsed and keeps it revealed when expanded.
 * Without an expandable player state, tabs do not overlay.
 */
fun nextTabExpanded(
    canExpand: Boolean,
    isExpanded: Boolean,
    isSameTab: Boolean
): Boolean = when {
    !canExpand -> false
    isSameTab -> !isExpanded
    else -> true
}

/**
 * Top inset of the tab content overlay: flush with the top of the viewport when expanded, docked
 * below the player when unconstrained, or retracted to [collapsedPadding] (viewport height) when
 * constrained so the player / photo carousel is fully revealed.
 */
fun tabTopPadding(
    playerHeight: Dp,
    isExpanded: Boolean,
    isConstrained: Boolean = false,
    collapsedPadding: Dp = playerHeight
): Dp = when {
    isExpanded -> 0.dp
    isConstrained -> collapsedPadding
    else -> playerHeight
}

/**
 * The Web shell's News / Photos / Contact / About tabs.
 *
 * On a viewport too short for the tab to be readable under the player, [isConstrained] is true and
 * a tab click reports through [onExpandedChange] so the shell can lift the whole pane over the
 * player — see [nextTabExpanded].
 */
@Composable
fun ScreenInfo(
    onOpenLink: (String) -> Unit,
    isConstrained: Boolean = false,
    isExpanded: Boolean = false,
    onExpandedChange: (Boolean) -> Unit = {},
    modifier: Modifier = Modifier
) {
    var selectedTabIndex by remember { mutableIntStateOf(0) }
    val tabs = listOf(
        labelText(LabelKey.ROUTE_NEWS),
        labelText(LabelKey.ROUTE_PHOTOS),
        labelText(LabelKey.ROUTE_CONTACT),
        labelText(LabelKey.ROUTE_ABOUT)
    )

    Column(modifier = modifier.fillMaxSize()) {
        PrimaryScrollableTabRow(
            selectedTabIndex = selectedTabIndex,
            modifier = Modifier.fillMaxWidth(),
            edgePadding = 16.dp
        ) {
            tabs.forEachIndexed { index, title ->
                Tab(
                    selected = selectedTabIndex == index,
                    onClick = {
                        onExpandedChange(
                            nextTabExpanded(
                                canExpand = isConstrained,
                                isExpanded = isExpanded,
                                isSameTab = selectedTabIndex == index
                            )
                        )
                        selectedTabIndex = index
                    },
                    text = {
                        Text(
                            text = title,
                            fontFamily = OxaniumFamily,
                            fontWeight = if (selectedTabIndex == index) FontWeight.Bold else FontWeight.Medium
                        )
                    }
                )
            }
        }

        when (selectedTabIndex) {
            0 -> PageNews(modifier = Modifier.weight(1f))
            1 -> PagePhotos(onOpenLink = onOpenLink, modifier = Modifier.weight(1f))
            2 -> PageContact(onOpenLink = onOpenLink, modifier = Modifier.weight(1f))
            3 -> PageAbout(onOpenLink = onOpenLink, modifier = Modifier.weight(1f))
        }
    }
}
