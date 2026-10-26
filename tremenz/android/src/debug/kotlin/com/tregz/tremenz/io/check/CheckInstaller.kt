package com.tregz.tremenz.io.check

import android.util.Log
import com.google.firebase.appcheck.FirebaseAppCheck
import com.google.firebase.appcheck.debug.DebugAppCheckProviderFactory

/** Debug builds attest with the App Check debug provider; the dependency is debug-only. */
object CheckInstaller {
    fun install() {
        try {
            FirebaseAppCheck.getInstance().installAppCheckProviderFactory(
                DebugAppCheckProviderFactory.getInstance()
            )
        } catch (e: Exception) {
            Log.w("CheckInstaller", "FirebaseAppCheck initialization failed: ${e.message}")
        }
    }
}
