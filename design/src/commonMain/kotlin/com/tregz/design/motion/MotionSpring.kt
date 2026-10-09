package com.tregz.design.motion

import androidx.compose.animation.core.FiniteAnimationSpec
import androidx.compose.animation.core.snap
import androidx.compose.animation.core.spring

/**
 * The Material 3 Expressive motion springs, which the JetBrains Material 3 artifact keeps internal.
 *
 * Spatial specs move things around and may overshoot; effects specs fade and recolor and must not.
 * Each takes [reduced] (see [isReducedMotion]) and then snaps instead of animating.
 */
object MotionSpring {

    fun <T> spatial(reduced: Boolean = false): FiniteAnimationSpec<T> =
        if (reduced) snap() else spring(dampingRatio = 0.8f, stiffness = 380f)

    fun <T> spatialFast(reduced: Boolean = false): FiniteAnimationSpec<T> =
        if (reduced) snap() else spring(dampingRatio = 0.6f, stiffness = 800f)

    fun <T> spatialSlow(reduced: Boolean = false): FiniteAnimationSpec<T> =
        if (reduced) snap() else spring(dampingRatio = 0.8f, stiffness = 200f)

    fun <T> effects(reduced: Boolean = false): FiniteAnimationSpec<T> =
        if (reduced) snap() else spring(dampingRatio = 1f, stiffness = 1600f)

    fun <T> effectsSlow(reduced: Boolean = false): FiniteAnimationSpec<T> =
        if (reduced) snap() else spring(dampingRatio = 1f, stiffness = 800f)
}
