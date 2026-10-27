package com.tregz.quiz.compose.ui.component

import androidx.compose.material3.IconButton
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.runtime.Composable
import org.jetbrains.compose.resources.DrawableResource
import org.jetbrains.compose.resources.painterResource

private const val DISABLED_ALPHA = 0.38f

@Composable
fun Icon(resource: DrawableResource, description: String, enabled: Boolean = true, onClick: () -> Unit) {
    IconButton(onClick = onClick, enabled = enabled) {
        val tint = MaterialTheme.colorScheme.primary
        Icon(
            painter = painterResource(resource),
            contentDescription = description,
            tint = if (enabled) tint else tint.copy(alpha = DISABLED_ALPHA)
        )
    }
}
