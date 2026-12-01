package com.tregz.tremenz.io.cloud

import kotlinx.coroutines.Job

/** Android backs the catalogue with the native Firebase SDKs. */
actual class CloudSource actual constructor() {

    private val firebase = FirebaseCloud()

    actual fun sync(): Job = firebase.sync()
}
