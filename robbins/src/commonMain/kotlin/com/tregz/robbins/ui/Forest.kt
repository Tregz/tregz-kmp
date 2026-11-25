package com.tregz.robbins.ui

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableLongStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.runtime.withFrameMillis
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Canvas
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.ImageBitmap
import androidx.compose.ui.graphics.Paint
import androidx.compose.ui.graphics.PaintingStyle
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.unit.IntSize
import com.tregz.design.motion.isReducedMotion
import kotlinx.coroutines.cancelAndJoin
import kotlinx.coroutines.delay
import kotlinx.coroutines.isActive
import kotlinx.coroutines.joinAll
import kotlinx.coroutines.launch
import kotlin.math.PI
import kotlin.math.cos
import kotlin.math.sin
import kotlin.math.sqrt
import kotlin.random.Random

private data class Node(
    val x: Float,
    val y: Float,
    val angle: Float,
    val radius: Float,
    val curve: Float? = null
)

// The bitmap is re-uploaded to the GPU on every frame while the forest grows; Safari drops the
// WebGL context (blank canvas, dead clicks) under large per-frame uploads, so keep it small.
// The pale strokes upscale without visible loss.
private const val MAX_PIXELS = 2_000_000f
private const val MAX_TREES = 60
private const val MAX_DEPTH = 7
private const val MAX_NODES_PER_TREE = 4_000
private const val MAX_TRUNK_SIZING = 160f
private const val SETTLE_MS = 300L

/** Per-tree growth state: a node budget and the foliage levels, both discarded once the tree is drawn. */
private class Growth(var budget: Int) {
    val foliage = mutableListOf<List<Node>>()
}

@Composable
fun Forest(modifier: Modifier = Modifier) {
    val density = LocalDensity.current.density
    val reducedMotion = isReducedMotion()

    BoxWithConstraints(modifier = modifier.fillMaxSize()) {
        val measuredWidth = maxWidth.value
        val measuredHeight = maxHeight.value

        // Debounce size changes (window drag, keyboard) so each intermediate size does not
        // allocate and grow a new full-size bitmap.
        var settled by remember { mutableStateOf(IntSize.Zero) }
        LaunchedEffect(measuredWidth, measuredHeight) {
            if (!measuredWidth.isFinite() || !measuredHeight.isFinite()) return@LaunchedEffect
            if (settled != IntSize.Zero) delay(SETTLE_MS)
            settled = IntSize(measuredWidth.toInt(), measuredHeight.toInt())
        }

        val width = settled.width.toFloat()
        val height = settled.height.toFloat()
        val safeDensity = if (density.isFinite() && density > 0f) density else 1f

        val scale = remember(settled, safeDensity) {
            if (width <= 0f || height <= 0f) 0f
            else minOf(safeDensity, sqrt(MAX_PIXELS / (width * height))).coerceAtLeast(0.1f)
        }
        val bitmap = remember(settled, scale) {
            if (scale > 0f) {
                val pixelWidth = (width * scale).toInt().coerceAtLeast(1)
                val pixelHeight = (height * scale).toInt().coerceAtLeast(1)
                try {
                    ImageBitmap(pixelWidth, pixelHeight)
                } catch (_: Throwable) {
                    null // too large for this device: skip the decoration rather than crash
                }
            } else null
        }

        // Heartbeat: invalidates the canvas only while the forest grows, then stops.
        val frameTrigger = remember { mutableLongStateOf(0L) }

        if (bitmap != null) {
            Canvas(modifier = Modifier.fillMaxSize()) {
                frameTrigger.longValue // Observe heartbeat
                drawImage(
                    bitmap,
                    dstSize = IntSize(size.width.toInt().coerceAtLeast(1), size.height.toInt().coerceAtLeast(1))
                )
            }

            LaunchedEffect(bitmap, reducedMotion) {
                val ticker = if (!reducedMotion) {
                    launch {
                        while (isActive) {
                            withFrameMillis { frameTrigger.longValue = it }
                        }
                    }
                } else null

                val canvas = Canvas(bitmap)
                val paint = Paint().apply {
                    isAntiAlias = true
                    style = PaintingStyle.Stroke
                }

                canvas.save()
                canvas.scale(scale, scale)

                fun drawPersistent(color: Color, width: Float, block: Path.() -> Unit) {
                    paint.color = color
                    paint.strokeWidth = width
                    val path = Path().apply(block)
                    canvas.drawPath(path, paint)
                }

                val count = (width / 20).toInt().coerceIn(1, MAX_TREES)
                val trees = List(count) { i ->
                    launch {
                        // Reduced motion: no staggered growth, draw the finished forest at once.
                        if (!reducedMotion) delay(50L * i)
                        val growth = Growth(MAX_NODES_PER_TREE)
                        tree(width, height, growth) { c, w, b -> drawPersistent(c, w, b) }
                        // Foliage is drawn and then dropped with the tree, never retained.
                        foliage(growth.foliage, reducedMotion) { c, w, b -> drawPersistent(c, w, b) }
                    }
                }
                trees.joinAll()
                ticker?.cancelAndJoin()
                canvas.restore()
                frameTrigger.longValue = withFrameMillis { it }
            }
        }
    }
}

private fun angle(previous: Float, height: Float): Float {
    return previous + real(height / 100f + next(50))
}

private fun branch(
    node: Node,
    curve: Float,
    sizing: Float,
    color: Color,
    height: Float,
    draw: (Color, Float, Path.() -> Unit) -> Unit
): Node {
    var reduction = Random.nextFloat() * 2f
    if (reduction > 1f) reduction = 1f
    val radius = node.radius * reduction
    val a = angle(node.angle, height)
    val multiplier = (a * PI / 180f).toFloat() + real(Random.nextFloat() / 2f)
    val x = node.x + sizing * cos(multiplier)
    val y = node.y - sizing * sin(multiplier)
    val end = Node(x, y, a, radius, curve)
    
    draw(color, radius) {
        moveTo(node.x, node.y)
        cubicTo(node.x, node.y, node.x + curve, node.y + curve, x, y)
    }
    return end
}

private fun branches(
    nodes: List<Node>,
    color: Color,
    sizing: Float,
    growth: Growth,
    height: Float,
    depth: Int,
    draw: (Color, Float, Path.() -> Unit) -> Unit
) {
    if (nodes.isEmpty() || growth.budget <= 0) return
    growth.budget -= nodes.size * 4
    val reduction = (next(20) + 50) / 100f
    val smaller = sizing * reduction
    val list = mutableListOf<Node>()
    
    nodes.forEach { node ->
        val base = node.copy(radius = node.radius * reduction)
        
        var straight = Random.nextBoolean()
        var curve = curve(base, straight)
        list.add(branch(base, curve, smaller + curve, color, height, draw))
        
        straight = if (straight) false else Random.nextBoolean()
        curve = curve(base, straight)
        list.add(branch(base, curve, smaller - curve, color, height, draw))
        
        straight = if (straight) false else Random.nextBoolean()
        curve = curve(base, straight)
        list.add(branch(base, curve, smaller + curve * 2f, color, height, draw))
        
        straight = false
        curve = curve(base, straight)
        list.add(branch(base, curve, smaller - curve * 2f, color, height, draw))
    }
    
    growth.foliage.add(nodes)
    if (smaller > 10f && depth < MAX_DEPTH)
        branches(list, color, smaller, growth, height, depth + 1, draw)
}

private fun curve(node: Node, straight: Boolean): Float {
    return if (straight && node.curve != null) - node.curve
    else real(next(5) + 1f)
}

private suspend fun foliage(
    foliage: List<List<Node>>,
    reducedMotion: Boolean,
    draw: (Color, Float, Path.() -> Unit) -> Unit
) {
    foliage.forEach { nodes ->
        if (!reducedMotion) delay(10L)
        val color = shaded(Color(0xFFCCEECC))
        val sizing = 5f
        nodes.forEach { node ->
            val multiplier = (node.angle * PI / 180f).toFloat()
            val endX = node.x + real(sizing * cos(multiplier))
            val endY = node.y + real(sizing * sin(multiplier))
            leaf(node.x, node.y, sizing / 5f, endX, endY, color, draw)
        }
    }
}

private fun leaf(
    startX: Float,
    startY: Float,
    curve: Float,
    endX: Float,
    endY: Float,
    color: Color,
    draw: (Color, Float, Path.() -> Unit) -> Unit,
    inverted: Boolean = false
) {
    draw(color, 1f) {
        moveTo(startX, startY)
        cubicTo(startX, startY, startX + curve, endY + curve, endX, endY)
    }

    if (!inverted) {
        leaf(startX, startY, -curve, endX, endY, color, draw, true)
    }
}

private fun next(until: Int) : Float = Random.nextInt(until).toFloat()

private fun real(number: Float): Float = number * if (Random.nextBoolean()) -1f else 1f

private fun shaded(color: Color): Color {
    val percent = -0.2f * Random.nextFloat()
    return Color(
        red = (color.red * (1 + percent)).coerceIn(0f, 1f),
        green = (color.green * (1 + percent)).coerceIn(0f, 1f),
        blue = (color.blue * (1 + percent)).coerceIn(0f, 1f),
        alpha = color.alpha
    )
}

private fun tree(
    width: Float,
    height: Float,
    growth: Growth,
    draw: (Color, Float, Path.() -> Unit) -> Unit
) {
    val sizing = (height / ((Random.nextFloat() * 5f + 5f) * 2f) + next(50)).coerceIn(1f, MAX_TRUNK_SIZING)
    val root = width * 0.5f + real(next(50) + 1f) * width * 0.01f
    val color = shaded(Color(0xFFDDEEDD))
    
    trunk(root, height, 10f, color, sizing, growth, draw)
    trunk(root, height - sizing / 2f, 7f, color, sizing / 2f, growth, draw)
    trunk(root, height - sizing / 2f - sizing / 3f, 3f, color, sizing / 3f, growth, draw)
}

private fun trunk(
    root: Float,
    height: Float,
    radius: Float,
    color: Color,
    sizing: Float,
    growth: Growth,
    draw: (Color, Float, Path.() -> Unit) -> Unit
) {
    val curve = real(next(5) + 1f)
    val trunkY = height - sizing - 50f
    val trunk = Node(root, trunkY, 90f, radius)
    
    draw(color, radius) {
        moveTo(root, height - 50f)
        cubicTo(root, height - 100f, root + curve, trunkY, root, trunkY)
    }
    
    branches(listOf(trunk), color, sizing, growth, height, 0, draw)
}
