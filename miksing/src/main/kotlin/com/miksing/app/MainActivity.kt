package com.miksing.app

import android.graphics.Color
import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.SystemBarStyle
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.activity.viewModels
import com.miksing.app.ui.MainScreen
import com.miksing.app.ui.theme.MiksingTheme

class MainActivity : ComponentActivity() {
    
    private val viewModel: MainViewModel by viewModels()

    override fun onCreate(savedInstanceState: Bundle?) {
        // The UI is dark in every system mode, so the bars need light icons on a transparent scrim.
        enableEdgeToEdge(
            statusBarStyle = SystemBarStyle.dark(Color.TRANSPARENT),
            navigationBarStyle = SystemBarStyle.dark(Color.TRANSPARENT)
        )
        super.onCreate(savedInstanceState)
        
        setContent {
            MiksingTheme {
                MainScreen(viewModel = viewModel)
            }
        }
    }

    override fun onStop() {
        // Do not keep playing in the background; a rotation restarts the activity and keeps playing.
        if (!isChangingConfigurations) {
            viewModel.pausePlayback()
        }
        super.onStop()
    }
}
