package com.tregz.tremenz.io.cloud

import kotlinx.coroutines.Job

/**
 * Entry point onto the catalogue backend. Android actualizes it against the native Firebase SDK
 * (`FirebaseCloud`); web actualizes it against the Firebase JS SDK.
 */
expect class CloudSource() {

    /**
     * Fetches every [CloudPath] collection and feeds the result into `ModelRepository`, which also
     * receives the outcome through its mixes status (and a retry hook for a failed run). The
     * returned [Job] completes when the run does; a run already in flight is returned, not doubled.
     */
    fun sync(): Job
}
