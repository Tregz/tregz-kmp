package com.tregz.learning.ui

import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.CheckCircle
import androidx.compose.material.icons.rounded.Error
import androidx.compose.material.icons.rounded.Lightbulb
import androidx.compose.material.icons.rounded.PlayArrow
import androidx.compose.material.icons.rounded.Psychology
import androidx.compose.material3.Button
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedCard
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import com.tregz.learning.data.Challenge
import com.tregz.learning.data.Result
import com.tregz.learning.engine.ChallengeEngine
import com.tregz.learning.samples.SolutionRegistry
import kotlinx.coroutines.launch

@Composable
fun BanditChallengeScreen(
    challenge: Challenge,
    modifier: Modifier = Modifier
) {
    var results by remember(challenge.id) { mutableStateOf<List<Result>>(emptyList()) }
    var isRunning by remember(challenge.id) { mutableStateOf(false) }
    val engine = remember { ChallengeEngine() }
    val scope = rememberCoroutineScope()

    Column(
        modifier = modifier
            .fillMaxSize()
            .verticalScroll(rememberScrollState())
            .padding(16.dp)
    ) {
        // Title & Header
        Row(verticalAlignment = Alignment.CenterVertically) {
            Icon(
                Icons.Rounded.Psychology,
                contentDescription = null,
                tint = MaterialTheme.colorScheme.primary,
                modifier = Modifier.padding(end = 8.dp)
            )
            Text(
                text = challenge.title,
                style = MaterialTheme.typography.headlineMedium,
                fontWeight = FontWeight.Bold
            )
        }
        
        Spacer(modifier = Modifier.height(4.dp))
        Text(
            text = "Reinforcement Learning • Epsilon-Greedy Q-Learning",
            style = MaterialTheme.typography.labelLarge,
            color = MaterialTheme.colorScheme.primary
        )

        Spacer(modifier = Modifier.height(16.dp))

        // How it Works Explanatory Card
        Card(
            modifier = Modifier.fillMaxWidth(),
            colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surfaceVariant.copy(alpha = 0.5f))
        ) {
            Column(modifier = Modifier.padding(16.dp)) {
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Icon(Icons.Rounded.Lightbulb, contentDescription = null, tint = Color(0xFFFFA000))
                    Spacer(Modifier.width(8.dp))
                    Text(
                        text = "How the Multi-Armed Bandit Works",
                        style = MaterialTheme.typography.titleMedium,
                        fontWeight = FontWeight.Bold
                    )
                }
                Spacer(Modifier.height(8.dp))
                Text(
                    text = "• Problem: An agent faces K slot machine arms. Each arm yields rewards from a secret probability distribution with a hidden mean return.\n" +
                           "• Exploration (ε = 15%): The agent randomly picks an arm to learn its output distribution.\n" +
                           "• Exploitation (85%): The agent pulls the arm with the highest estimated Q-value.\n" +
                           "• Q-Value Update: Q(a) ← Q(a) + α · (Reward - Q(a)) updates beliefs incrementally.",
                    style = MaterialTheme.typography.bodyMedium
                )
            }
        }

        Spacer(modifier = Modifier.height(16.dp))

        // Values Tested Section
        Text(
            text = "Values Tested in Simulation",
            style = MaterialTheme.typography.titleMedium,
            fontWeight = FontWeight.SemiBold
        )
        Spacer(Modifier.height(8.dp))

        challenge.testCases.forEachIndexed { idx, testCase ->
            OutlinedCard(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(vertical = 4.dp)
            ) {
                Column(modifier = Modifier.padding(12.dp)) {
                    Text(
                        text = "Test #${idx + 1}: ${testCase.input}",
                        style = MaterialTheme.typography.bodyMedium,
                        fontFamily = FontFamily.Monospace,
                        fontWeight = FontWeight.Bold
                    )
                    Spacer(Modifier.height(4.dp))
                    val parts = testCase.input.split(":")
                    if (parts.size >= 3) {
                        Text(
                            text = "• Arms Count: ${parts[1]} arms\n" +
                                   "• Hidden Mean Rewards: [${parts[2]}]\n" +
                                   "• Steps Executed: 200 simulation pulls",
                            style = MaterialTheme.typography.bodySmall,
                            color = MaterialTheme.colorScheme.onSurfaceVariant
                        )
                    }
                }
            }
        }

        Spacer(modifier = Modifier.height(16.dp))

        // Execute Button
        Button(
            onClick = {
                val solutionPair = SolutionRegistry.solutions["Multi-Armed Bandit RL"]
                if (solutionPair == null) {
                    results = listOf(
                        Result(
                            challengeId = challenge.id,
                            isSuccess = false,
                            error = "No bandit solution is registered"
                        )
                    )
                } else if (!isRunning) {
                    isRunning = true
                    scope.launch {
                        try {
                            results = engine.executeSafely(challenge, solutionPair.first, solutionPair.second)
                        } finally {
                            isRunning = false
                        }
                    }
                }
            },
            enabled = !isRunning,
            modifier = Modifier.fillMaxWidth(),
            shape = MaterialTheme.shapes.medium
        ) {
            Icon(Icons.Rounded.PlayArrow, contentDescription = null)
            Spacer(Modifier.width(8.dp))
            Text(if (isRunning) "Simulating..." else "Simulate Bandit Agent")
        }

        Spacer(modifier = Modifier.height(20.dp))

        // Test Results & Explanation Dashboard
        if (results.isNotEmpty()) {
            Text(
                text = "Simulation Results & Pass Criteria",
                style = MaterialTheme.typography.titleLarge,
                fontWeight = FontWeight.Bold
            )
            Spacer(Modifier.height(8.dp))

            results.forEach { result ->
                val isPass = result.output?.startsWith("PASS") == true || result.isSuccess
                Card(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(vertical = 6.dp),
                    colors = CardDefaults.cardColors(
                        containerColor = if (isPass) Color(0xFFE8F5E9) else Color(0xFFFFEBEE)
                    )
                ) {
                    Column(modifier = Modifier.padding(16.dp)) {
                        Row(verticalAlignment = Alignment.CenterVertically) {
                            Icon(
                                if (isPass) Icons.Rounded.CheckCircle else Icons.Rounded.Error,
                                contentDescription = null,
                                tint = if (isPass) Color(0xFF2E7D32) else Color(0xFFC62828)
                            )
                            Spacer(Modifier.width(8.dp))
                            Text(
                                text = if (isPass) "TEST PASSED" else "TEST FAILED",
                                style = MaterialTheme.typography.titleMedium,
                                fontWeight = FontWeight.Bold,
                                color = if (isPass) Color(0xFF2E7D32) else Color(0xFFC62828)
                            )
                        }
                        Spacer(Modifier.height(8.dp))
                        result.output?.let { output ->
                            Text(
                                text = output,
                                style = MaterialTheme.typography.bodySmall,
                                fontFamily = FontFamily.Monospace,
                                color = Color(0xFF1B5E20)
                            )
                        }
                        result.error?.let { error ->
                            Text(
                                text = error,
                                style = MaterialTheme.typography.bodySmall,
                                color = Color(0xFFC62828)
                            )
                        }
                    }
                }
            }
        }
    }
}
