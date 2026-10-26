package com.tregz.quiz.android

import android.os.Bundle
import android.util.Log
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.runtime.Composable
import androidx.compose.ui.tooling.preview.Preview
import dev.gitlive.firebase.Firebase
import dev.gitlive.firebase.initialize
import com.tregz.quiz.shared.ui.App

class MainActivity : ComponentActivity() {

    private companion object {
        const val TAG = "MainActivity"
    }

    override fun onCreate(savedInstanceState: Bundle?) {
        enableEdgeToEdge()
        super.onCreate(savedInstanceState)
        try {
            Firebase.initialize(this)
        } catch (ex: Exception) {
            // Already initialised by FirebaseInitProvider, or google-services.json is missing.
            Log.w(TAG, "Firebase init skipped: ${ex.message}")
        }
        setContent {
            App()
        }
    }
}

@Preview
@Composable
fun AppAndroidPreview() {
    App()
}