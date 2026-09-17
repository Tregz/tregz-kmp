package com.tregz.tremenz.ui.route

/**
 * The destinations the current target offers, in navigation order. Web carries the full set so it
 * can replace the static site; Android drops every [RouteKey.webOnly] entry.
 */
expect fun routeSet(): List<RouteKey>
