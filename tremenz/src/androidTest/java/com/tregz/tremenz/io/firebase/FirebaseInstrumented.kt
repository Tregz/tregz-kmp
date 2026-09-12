package com.tregz.tremenz.io.firebase

import android.content.Context
import android.util.Log
import androidx.test.platform.app.InstrumentationRegistry
import com.google.firebase.Firebase
import com.google.firebase.appcheck.FirebaseAppCheck
import com.google.firebase.appcheck.debug.DebugAppCheckProviderFactory
import com.google.firebase.auth.auth
import com.tregz.tremenz.io.firebase.FirebaseCloud
import com.tregz.tremenz.io.firebase.FirebaseCloud.Path
import kotlinx.coroutines.runBlocking
import kotlinx.coroutines.tasks.await
import org.junit.Assert.assertEquals
import org.junit.Assert.assertNotNull
import org.junit.Assert.assertTrue
import org.junit.Before
import org.junit.Test

class FirebaseInstrumented {

    private val tag = "FirebaseInstrumented"

    private val context: Context
        get() = InstrumentationRegistry.getInstrumentation().targetContext

    @Before
    fun setupAppCheck() {
        try {
            val appCheck = FirebaseAppCheck.getInstance()
            appCheck.installAppCheckProviderFactory(DebugAppCheckProviderFactory.getInstance())
            Log.d(tag, "Installed DebugAppCheckProviderFactory in test setup")
        } catch (e: Exception) {
            Log.e(tag, "Error setting up App Check: ${e.message}", e)
        }
    }

    private fun auth(): Boolean = runBlocking {
        if (Firebase.auth.currentUser?.isAnonymous == true) {
            Log.d(tag, "Already signed in anonymously as ${Firebase.auth.currentUser?.uid}")
            true
        } else {
            try {
                val authResult = Firebase.auth.signInAnonymously().await()
                Log.d(tag, "Signed in anonymously: uid=${authResult.user?.uid}")
                true
            } catch (e: Exception) {
                Log.e(tag, "Anonymous auth failed: ${e.message}", e)
                false
            }
        }
    }

    @Test
    fun testAuthentication() {
        val isAuthenticated = auth()
        assertTrue("Firebase anonymous authentication should succeed", isAuthenticated)
        assertNotNull("Current user should not be null", Firebase.auth.currentUser)
    }

    @Test
    fun firestore() {
        val cloud = FirebaseCloud()
        assertTrue("Auth required for test", auth())
        runBlocking {
            Log.d(tag, "Starting getVideos for path: ${Path.APERO.lowercase()}")
            val list = cloud.getVideos(Path.APERO.lowercase())
            Log.d(tag, "getVideos returned ${list?.size} items")
            assertNotNull("Returned list should not be null", list)
            assertEquals("Collection 'apero' should contain 12 documents", 12, list?.size)
        }
    }

    @Test
    fun firestoreFromServer() {
        val cloud = FirebaseCloud()
        assertTrue("Auth required for test", auth())
        runBlocking {
            Log.d(tag, "Starting getVideosFromServer for path: ${Path.APERO.lowercase()}")
            val list = cloud.getVideosFromServer(Path.APERO.lowercase())
            Log.d(tag, "getVideosFromServer returned ${list?.size} items")
            assertNotNull("Returned list should not be null", list)
            assertEquals("Collection 'apero' from server should contain 12 documents", 12, list?.size)
        }
    }
}
