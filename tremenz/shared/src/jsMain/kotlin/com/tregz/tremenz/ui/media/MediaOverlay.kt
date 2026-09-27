package com.tregz.tremenz.ui.media

import androidx.compose.animation.core.LinearEasing
import androidx.compose.animation.core.RepeatMode
import androidx.compose.animation.core.animateFloat
import androidx.compose.animation.core.infiniteRepeatable
import androidx.compose.animation.core.rememberInfiniteTransition
import androidx.compose.animation.core.tween
import androidx.compose.foundation.layout.Box
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.sp
import com.tregz.tremenz.ui.label.LabelKey
import com.tregz.tremenz.ui.label.labelText
import kotlin.math.PI
import kotlin.math.pow
import kotlin.math.sin

/**
 * Progress text animation with spotlight effect, mirroring the Android LoadingView.
 */
@Composable
actual fun MediaOverlay(modifier: Modifier) {
    val transition = rememberInfiniteTransition(label = "SpotlightTransition")
    val progress by transition.animateFloat(
        initialValue = 0f,
        targetValue = 1f,
        animationSpec = infiniteRepeatable(
            animation = tween(durationMillis = 1800, easing = LinearEasing),
            repeatMode = RepeatMode.Restart
        ),
        label = "SpotlightProgress"
    )

    // Match Android LoadingView AnimatorInterpolator:
    // (2.0.pow(-6.5 * input) * sin(2 * PI * (input - f / 4) / f) + 1).toFloat()
    // with f = 0.6f, oscillating over 1800ms
    val f = 0.6
    val t = progress.toDouble()
    val interpolated = 2.0.pow(-6.5 * t) * sin(2.0 * PI * (t - f / 4.0) / f) + 1.0
    // Maps to angle in degrees, with light swinging across the text "Loading" centered at the 'i'
    val swingOffset = (sin((interpolated - 1.0) * PI) * 110.0).toFloat()

    val loading = labelText(LabelKey.STATUS_LOADING)

    Box(
        modifier = modifier,
        contentAlignment = Alignment.Center
    ) {
        // Base dark text matching R.color.text_color (#484848) and text_size (56sp)
        Text(
            text = loading,
            fontSize = 56.sp,
            fontWeight = FontWeight.Bold,
            color = Color(0xFF484848)
        )

        // Spotlight beam sweeping across the letters with white cone
        Text(
            text = loading,
            fontSize = 56.sp,
            fontWeight = FontWeight.Bold,
            style = TextStyle(
                brush = Brush.radialGradient(
                    colors = listOf(
                        Color.White,
                        Color.White.copy(alpha = 0.95f),
                        Color.White.copy(alpha = 0.35f),
                        Color.Transparent
                    ),
                    center = Offset(
                        x = 110f + swingOffset,
                        y = 35f
                    ),
                    radius = 85f
                )
            )
        )
    }
}
