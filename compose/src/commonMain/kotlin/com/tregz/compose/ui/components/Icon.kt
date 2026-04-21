package com.tregz.compose.ui.components

import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.size
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import org.jetbrains.compose.resources.DrawableResource
import org.jetbrains.compose.resources.painterResource

@Composable
fun Icon(resource: DrawableResource, description: String) {
    Box(contentAlignment = Alignment.Center, modifier = Modifier.size(48.dp)) {
        Icon(
            painter = painterResource(resource),
            contentDescription = description,
            tint = MaterialTheme.colorScheme.onPrimaryContainer
        )
    }
}