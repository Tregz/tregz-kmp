package com.tregz.quiz.compose.ui.component

import androidx.compose.animation.core.Animatable
import androidx.compose.animation.core.LinearEasing
import androidx.compose.animation.core.tween
import androidx.compose.foundation.Image
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.size
import androidx.compose.material3.minimumInteractiveComponentSize
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import com.tregz.design.motion.isReducedMotion
import kotlinx.coroutines.isActive
import org.jetbrains.compose.resources.painterResource
import tregz.quiz.compose.generated.resources.Res
import tregz.quiz.compose.generated.resources.ic_launcher_blue_core
import tregz.quiz.compose.generated.resources.ic_launcher_blue_swirl

/**
 * Animated branding logo faithful to the original [ic_launcher_blue] vector design.
 *
 * Consists of the original stationary central core (dark blue hexagon, light blue hexagon frame,
 * glowing 4-pointed star, and cosmic dots) and the surrounding vortex of curved lines.
 * When [isLoading] is true, the outer orbital lines rotate around the fixed center.
 * When loading stops, the rotation freezes in place at its current angle rather than snapping back.
 */
@Composable
fun BlueLogo(
    isLoading: () -> Boolean,
    modifier: Modifier = Modifier,
    size: Dp = 108.dp,
    contentDescription: String? = null,
    onClick: (() -> Unit)? = null
) {
    val rotation = remember { Animatable(0f) }
    val loading = isLoading()
    val reducedMotion = isReducedMotion()

    LaunchedEffect(loading, reducedMotion) {
        if (loading && !reducedMotion) {
            while (isActive) {
                rotation.animateTo(
                    targetValue = rotation.value + 360f,
                    animationSpec = tween(durationMillis = 2400, easing = LinearEasing)
                )
            }
        }
    }

    val semanticsMod = if (contentDescription != null) {
        Modifier.semantics { this.contentDescription = contentDescription }
    } else Modifier

    val clickableMod = if (onClick != null) {
        Modifier
            .minimumInteractiveComponentSize()
            .clickable(interactionSource = null, indication = null, onClick = onClick)
    } else Modifier

    Box(
        modifier = modifier
            .size(size)
            .then(clickableMod)
            .then(semanticsMod),
        contentAlignment = Alignment.Center
    ) {
        Image(
            painter = painterResource(Res.drawable.ic_launcher_blue_swirl),
            contentDescription = null,
            modifier = Modifier
                .size(size)
                .graphicsLayer {
                    rotationZ = rotation.value
                }
        )

        Image(
            painter = painterResource(Res.drawable.ic_launcher_blue_core),
            contentDescription = null,
            modifier = Modifier.size(size)
        )
    }
}
