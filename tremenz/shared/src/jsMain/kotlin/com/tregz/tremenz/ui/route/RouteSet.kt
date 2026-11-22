package com.tregz.tremenz.ui.route

actual fun routeSet(): List<RouteKey> = RouteKey.entries

actual fun hasSearch(): Boolean = false

actual fun hasSettings(): Boolean = false

actual fun isAndroid(): Boolean = false
