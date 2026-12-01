package com.tregz.tremenz.ui.route

/**
 * The destinations the current target offers, in navigation order. Web carries every [RouteKey];
 * Android currently offers Mixes only, so it shows no navigation at all.
 */
expect fun routeSet(): List<RouteKey>

/** Whether the Mixes screen offers its search bar; Web waits until its place is decided. */
expect fun hasSearch(): Boolean

/** Whether the top-left icon opens a dedicated Settings screen instead of the share dialog. */
expect fun hasSettings(): Boolean

/** Whether the app is running on the Android target. */
expect fun isAndroid(): Boolean
