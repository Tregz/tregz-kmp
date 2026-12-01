package com.tregz.tremenz.ui.route

actual fun routeSet(): List<RouteKey> = listOf(RouteKey.MIXES)

actual fun hasSearch(): Boolean = true

actual fun hasSettings(): Boolean = true

actual fun isAndroid(): Boolean = true
