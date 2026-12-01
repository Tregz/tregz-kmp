package com.tregz.learning

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.tooling.preview.Preview
import androidx.compose.ui.tooling.preview.Devices
import androidx.navigation3.runtime.NavEntry
import androidx.navigation3.runtime.NavKey
import androidx.navigation3.runtime.rememberNavBackStack
import androidx.navigation3.ui.NavDisplay
import androidx.compose.material3.adaptive.ExperimentalMaterial3AdaptiveApi
import androidx.compose.material3.adaptive.navigation3.rememberListDetailSceneStrategy
import androidx.compose.material3.adaptive.navigation3.ListDetailSceneStrategy
import com.tregz.learning.data.ChallengeRepository
import com.tregz.learning.ui.BanditChallengeScreen
import com.tregz.learning.ui.ChallengeDetailScreen
import com.tregz.learning.ui.ChallengeListScreen
import com.tregz.learning.ui.theme.LearningTheme
import kotlinx.serialization.Serializable

@OptIn(ExperimentalMaterial3AdaptiveApi::class)
class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        setContent {
            LearningTheme {
                val backStack = rememberNavBackStack(Dest.ChallengeList)
                val listDetailStrategy = rememberListDetailSceneStrategy<NavKey>()

                Scaffold(modifier = Modifier.fillMaxSize()) { innerPadding ->
                    NavDisplay(
                        backStack = backStack,
                        modifier = Modifier.padding(innerPadding),
                        onBack = { if (backStack.size > 1) backStack.removeAt(backStack.size - 1) },
                        sceneStrategies = listOf(listDetailStrategy)
                    ) { key ->
                        when (key) {
                            is Dest.ChallengeList -> NavEntry(
                                key = key,
                                metadata = ListDetailSceneStrategy.listPane(
                                    detailPlaceholder = { ChallengeDetailPlaceholder() }
                                )
                            ) {
                                ChallengeListScreen(
                                    challenges = ChallengeRepository.challenges,
                                    onChallengeClick = { challenge ->
                                        backStack.add(Dest.ChallengeWorkspace(challenge.id))
                                    }
                                )
                            }
                            is Dest.ChallengeWorkspace -> NavEntry(
                                key = key,
                                metadata = ListDetailSceneStrategy.detailPane()
                            ) {
                                val challenge = ChallengeRepository.getChallenge(key.challengeId)
                                if (challenge != null) {
                                    if (challenge.id == "4") {
                                        BanditChallengeScreen(challenge = challenge)
                                    } else {
                                        ChallengeDetailScreen(challenge = challenge)
                                    }
                                } else {
                                    Text("Challenge not found")
                                }
                            }
                            else -> NavEntry(key = key) {
                                Text("Unknown destination")
                            }
                        }
                    }
                }


            }
        }
    }
}


@Serializable
sealed interface Dest : NavKey {
    @Serializable
    data object ChallengeList : Dest

    @Serializable
    data class ChallengeWorkspace(val challengeId: String) : Dest
}

@Composable
fun ChallengeDetailPlaceholder() {
    Box(modifier = Modifier.fillMaxSize(), contentAlignment = Alignment.Center) {
        Text("Select a challenge to see details", style = MaterialTheme.typography.bodyLarge)
    }
}

@Preview(name = "Phone", device = Devices.PHONE, showBackground = true)
@Preview(name = "Tablet", device = Devices.TABLET, showBackground = true)
@OptIn(ExperimentalMaterial3AdaptiveApi::class)
@Composable
private fun AppPreview() {
    LearningTheme {
        val backStack = rememberNavBackStack(Dest.ChallengeList)
        val listDetailStrategy = rememberListDetailSceneStrategy<NavKey>()
        
        // Mocking the behavior for preview
        NavDisplay(
            backStack = backStack,
            sceneStrategies = listOf(listDetailStrategy)
        ) { key ->
            when (key) {
                is Dest.ChallengeList -> NavEntry(
                    key = key,
                    metadata = ListDetailSceneStrategy.listPane(
                        detailPlaceholder = { ChallengeDetailPlaceholder() }
                    )
                ) {
                    ChallengeListScreen(
                        challenges = ChallengeRepository.challenges,
                        onChallengeClick = {}
                    )
                }
                is Dest.ChallengeWorkspace -> NavEntry(
                    key = key,
                    metadata = ListDetailSceneStrategy.detailPane()
                ) {
                    ChallengeDetailScreen(challenge = ChallengeRepository.challenges.first())
                }
                else -> NavEntry(key = key) {
                                Text("Unknown destination")
                            }
            }
        }
    }
}


