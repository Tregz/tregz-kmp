package com.tregz.tremenz.io.cloud

/** Android backs the catalogue with the native Firebase SDKs. */
actual class CloudSource actual constructor() {

    private val firebase = FirebaseCloud()

    actual fun sync() {
        firebase.sync()
    }
}
