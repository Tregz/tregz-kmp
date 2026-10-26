package com.tregz.tremenz.io.check

/**
 * Release builds carry no debug provider. A Play Integrity provider needs a new dependency and
 * Play Console setup, so until that lands this stays a no-op instead of shipping the debug one.
 */
object CheckInstaller {
    fun install() {}
}
