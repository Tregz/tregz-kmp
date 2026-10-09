package com.tregz.tremenz.ui.route

/**
 * The destinations the current target offers, in navigation order. Web carries every [RouteKey];
 * Android currently offers Mixes only, so it shows no navigation at all.
 */
expect fun routeSet(): List<RouteKey>
