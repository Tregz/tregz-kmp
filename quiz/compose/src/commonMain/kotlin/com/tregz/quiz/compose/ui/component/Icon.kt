package com.tregz.quiz.compose.ui.component

import androidx.compose.material3.IconButton
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.runtime.Composable
import org.jetbrains.compose.resources.DrawableResource
import org.jetbrains.compose.resources.painterResource

@Composable
fun Icon(resource: DrawableResource, description: String, onClick: () -> Unit) {
    IconButton(onClick = onClick) {
        Icon(
            painter = painterResource(resource),
            contentDescription = description,
            tint = MaterialTheme.colorScheme.primary
        )
    }
}