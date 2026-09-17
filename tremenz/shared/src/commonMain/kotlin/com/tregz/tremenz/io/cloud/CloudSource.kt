package com.tregz.tremenz.io.cloud

/**
 * Entry point onto the catalogue backend. Android actualizes it against the native Firebase SDK
 * (`FirebaseCloud`); web will actualize it against the Firebase JS SDK.
 */
expect class CloudSource() {

    /** Fetches every [CloudPath] collection and feeds the result into `ModelRepository`. */
    fun sync()
}
