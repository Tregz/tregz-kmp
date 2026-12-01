package com.tregz.quiz.compose.ui.component

import androidx.compose.animation.core.LinearEasing
import androidx.compose.animation.core.RepeatMode
import androidx.compose.animation.core.animateFloat
import androidx.compose.animation.core.infiniteRepeatable
import androidx.compose.animation.core.rememberInfiniteTransition
import androidx.compose.animation.core.tween
import androidx.compose.runtime.Composable
import androidx.compose.runtime.State
import androidx.compose.runtime.mutableFloatStateOf
import androidx.compose.runtime.remember
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.drawBehind
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.PathFillType
import androidx.compose.ui.graphics.drawscope.withTransform
import com.tregz.design.motion.isReducedMotion
import kotlin.math.PI
import kotlin.math.cos
import kotlin.math.max
import kotlin.math.sin
import kotlin.random.Random

// Geometry measured from the traced bg_launcher_gold.xml (108 x 108 viewport, centred).
private const val VIEWPORT = 108f
private const val VERTICES = 8
private const val LAYERS = 10
private const val OUTER_RADIUS = 51f
private const val INNER_RADIUS = 36f
private const val WOBBLE_DEGREES = 1.5f
private const val BREATH = 0.012f
private const val SEED = 108

// Tints taken from the original trace; bands pick from them irregularly, not in sequence.
private val Tints = listOf(
    Color(0xFFCE9720),
    Color(0xFFD49B17),
    Color(0xFFD0981B),
    Color(0xFF8E691C),
    Color(0xFF866220),
    Color(0xFF916A17)
)
private val Shadow = Color(0xFF492D0B)

/** Per-band irregularity so strokes are not copies: radius per vertex, tilt, corner, tint, alpha. */
private class Variant(
    val radius: FloatArray,
    val tilt: Float,
    val corner: Float,
    val color: Color
)

private val Variants = List(LAYERS + 1) { layer ->
    val random = Random(SEED + layer)
    Variant(
        radius = FloatArray(VERTICES) { random.nextFloat() * 1.6f - 0.8f },
        tilt = random.nextFloat() * 3f - 1.5f,
        corner = 0.18f + random.nextFloat() * 0.08f,
        color = if (layer == 0) Shadow.copy(alpha = 0.07f)
        else Tints[random.nextInt(Tints.size)].copy(alpha = 0.08f + random.nextFloat() * 0.08f)
    )
}

/**
 * Draws the gold octagon ring as [LAYERS] translucent, wide, slightly irregular octagon bands
 * minus a fixed hole. Tint and alpha vary from band to band without a pattern.
 *
 * [progress] is read inside the draw phase, so a looping 0..1 value animates the ring without
 * recomposition. Each band is phase-shifted by its depth, which gives a ripple across the ring.
 */
fun Modifier.goldBackdrop(progress: () -> Float = { 0f }): Modifier {
    // One Path per modifier instance, reset per band, instead of a new one on every frame.
    val path = Path().apply { fillType = PathFillType.EvenOdd }
    return drawBehind {
        val scale = max(size.width, size.height) / VIEWPORT
        val angle = progress() * 2f * PI.toFloat()
        withTransform({
            translate(size.width / 2f, size.height / 2f)
            scale(scale, scale, pivot = Offset.Zero)
        }) {
            for (layer in 0 until LAYERS) {
                val depth = layer / (LAYERS - 1f)
                val phase = angle - depth * 2f * PI.toFloat()
                val radius = lerpFloat(OUTER_RADIUS, INNER_RADIUS + 1.5f, depth) * (1f + BREATH * sin(phase))
                path.reset()
                path.octagon(radius, WOBBLE_DEGREES * sin(phase), Variants[layer])
                path.octagon(INNER_RADIUS, 0f, Variants[LAYERS])
                drawPath(path, Variants[layer].color)
            }
        }
    }
}

/**
 * Looping 0..1 value for [goldBackdrop]; whole-number frequencies keep the loop seamless.
 * Holds at 0 when the system asks for reduced motion.
 */
@Composable
fun rememberGoldProgress(durationMillis: Int = 12_000): State<Float> {
    if (isReducedMotion()) return remember { mutableFloatStateOf(0f) }
    return rememberInfiniteTransition(label = "gold").animateFloat(
        initialValue = 0f,
        targetValue = 1f,
        animationSpec = infiniteRepeatable(tween(durationMillis, easing = LinearEasing), RepeatMode.Restart),
        label = "gold"
    )
}

private fun lerpFloat(start: Float, stop: Float, fraction: Float) = start + (stop - start) * fraction

private fun Path.octagon(radius: Float, rotationDegrees: Float, variant: Variant) {
    val offset = (rotationDegrees + variant.tilt) * PI.toFloat() / 180f
    for (index in 0 until VERTICES) {
        val previous = vertex(radius, offset, variant, (index + VERTICES - 1) % VERTICES)
        val corner = vertex(radius, offset, variant, index)
        val next = vertex(radius, offset, variant, (index + 1) % VERTICES)
        val entry = Offset(
            corner.x + (previous.x - corner.x) * variant.corner,
            corner.y + (previous.y - corner.y) * variant.corner
        )
        val exit = Offset(
            corner.x + (next.x - corner.x) * variant.corner,
            corner.y + (next.y - corner.y) * variant.corner
        )
        if (index == 0) moveTo(entry.x, entry.y) else lineTo(entry.x, entry.y)
        quadraticTo(corner.x, corner.y, exit.x, exit.y)
    }
    close()
}

private fun vertex(radius: Float, offset: Float, variant: Variant, index: Int): Offset {
    val theta = offset + (index * 2f * PI.toFloat() / VERTICES) - PI.toFloat() / 2f
    val length = radius + variant.radius[index]
    return Offset(length * cos(theta), length * sin(theta))
}
