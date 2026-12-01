package com.tregz.quiz.compose.ui

import androidx.compose.animation.AnimatedContent
import androidx.compose.animation.core.FastOutSlowInEasing
import androidx.compose.animation.core.RepeatMode
import androidx.compose.animation.core.animateFloat
import androidx.compose.animation.core.infiniteRepeatable
import androidx.compose.animation.core.rememberInfiniteTransition
import androidx.compose.animation.core.tween
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.animation.togetherWith
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.interaction.collectIsHoveredAsState
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.FlowColumn
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.IntrinsicSize
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.layout.wrapContentWidth
import androidx.compose.foundation.selection.selectable
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.TextAutoSize
import androidx.compose.material3.Button
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.RadioButton
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.tooling.preview.Preview
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.em
import androidx.compose.ui.unit.sp
import com.tregz.design.motion.MotionSpring
import com.tregz.design.motion.isReducedMotion
import com.tregz.quiz.compose.ai.Strings
import com.tregz.quiz.compose.io.model.Ask
import com.tregz.quiz.compose.io.model.Status
import com.tregz.quiz.compose.ui.component.Container
import com.tregz.quiz.compose.ui.component.Layout

@Composable
fun Quiz(
    question: () -> IndexedValue<Ask>,
    strings: () -> Strings,
    status: () -> Status,
    score: () -> Pair<Int, Int>,
    selected: () -> Int?,
    revealed: () -> Boolean,
    onSelect: (Int) -> Unit,
    onReveal: () -> Unit,
    toNext: () -> Unit,
    onRetry: () -> Unit,
    onScoreClick: () -> Unit = {}
) {
    val reducedMotion = isReducedMotion()
    AnimatedContent(
        targetState = status() == Status.Loading,
        transitionSpec = {
            fadeIn(animationSpec = MotionSpring.effects(reducedMotion)) togetherWith
                fadeOut(animationSpec = MotionSpring.effects(reducedMotion))
        },
        label = "QuizLoading"
    ) { isLoading ->
        if (isLoading) {
            QuizSkeleton()
        } else {
            Layout(
                {
                    BoxWithConstraints {
                        val padding = if (maxWidth > 360.dp) (maxWidth - 360.dp) / 2 else 0.dp
                        Text(
                            if (status() == Status.Failed) strings().txAuthPermissionsFailure
                            else question().value.inquiry.replace(BRACKET_PREFIX, ""),
                            textAlign = TextAlign.Center,
                            fontWeight = FontWeight.Bold,
                            modifier = Modifier.padding(horizontal = padding),
                            maxLines = MAX_INQUIRY_LINES,
                            overflow = TextOverflow.Ellipsis,
                            autoSize = TextAutoSize.StepBased(minFontSize = 14.sp, maxFontSize = 16.sp),
                            style = TextStyle(lineHeight = 1.5.em)
                        )
                    }
                }, {
                    if (status() != Status.Failed) {
                        FlowColumn(modifier = Modifier.wrapContentWidth()) {
                            question().value.answers.forEachIndexed { index, option ->
                                val isSelected = selected() == index
                                FlowRow(
                                    modifier = Modifier
                                        .width(IntrinsicSize.Max)
                                        .heightIn(min = 48.dp)
                                        .selectable(
                                            selected = isSelected,
                                            interactionSource = null,
                                            indication = null,
                                            onClick = { onSelect(index) },
                                            role = Role.RadioButton
                                        ),
                                    itemVerticalAlignment = Alignment.CenterVertically
                                ) {
                                    RadioButton(
                                        selected = isSelected,
                                        onClick = null
                                    )

                                    val isCorrect = revealed() && option.second
                                    // The check mark backs up the bold weight so the answer is not shown by weight alone.
                                    Text(
                                        if (isCorrect) "\u2713 ${option.first}" else option.first,
                                        modifier = Modifier.weight(1f).padding(start = 8.dp),
                                        fontWeight = if (isCorrect) FontWeight.Bold else FontWeight.Normal,
                                        color = if (isCorrect) MaterialTheme.colorScheme.primary
                                        else MaterialTheme.colorScheme.onSurface
                                    )
                                }
                            }
                        }
                    }
                }, {
                    val isFailed = status() == Status.Failed
                    Button(
                        enabled = isFailed ||
                            (status() == Status.Loaded && (revealed() || selected() != null)),
                        onClick = {
                            when {
                                isFailed -> onRetry()
                                revealed() -> toNext()
                                else -> onReveal()
                            }
                        }
                    ) {
                        Text(
                            if (isFailed || revealed())
                                strings().btReloadText
                            else strings().btRevealText
                        )
                    }
                }, {
                    val interactionSource = remember { MutableInteractionSource() }
                    val isHovered by interactionSource.collectIsHoveredAsState()
                    val shape = RoundedCornerShape(8.dp)
                    Box(
                        modifier = Modifier
                            .border(
                                width = 1.dp,
                                color = if (isHovered) MaterialTheme.colorScheme.outline else Color.Transparent,
                                shape = shape
                            )
                            .clickable(
                                interactionSource = interactionSource,
                                indication = null,
                                onClick = onScoreClick
                            )
                            .padding(horizontal = 12.dp, vertical = 6.dp),
                        contentAlignment = Alignment.Center
                    ) {
                        Text(
                            "${score().first}/${score().second}",
                            color = MaterialTheme.colorScheme.onSurface
                        )
                    }
                }
            )
        }
    }
}

@Composable
fun QuizSkeleton() {
    val reducedMotion = isReducedMotion()
    val alpha = if (reducedMotion) {
        0.35f
    } else {
        val transition = rememberInfiniteTransition(label = "QuizSkeleton")
        val animatedAlpha by transition.animateFloat(
            initialValue = 0.2f,
            targetValue = 0.55f,
            animationSpec = infiniteRepeatable(
                animation = tween(durationMillis = 800, easing = FastOutSlowInEasing),
                repeatMode = RepeatMode.Reverse
            ),
            label = "QuizSkeletonAlpha"
        )
        animatedAlpha
    }
    val boneColor = MaterialTheme.colorScheme.onSurface.copy(alpha = alpha)
    val shape = RoundedCornerShape(8.dp)

    Layout(
        header = {
            Column(
                horizontalAlignment = Alignment.CenterHorizontally,
                verticalArrangement = Arrangement.spacedBy(10.dp)
            ) {
                Box(
                    modifier = Modifier
                        .width(260.dp)
                        .height(16.dp)
                        .background(boneColor, shape)
                )
                Box(
                    modifier = Modifier
                        .width(180.dp)
                        .height(16.dp)
                        .background(boneColor, shape)
                )
            }
        },
        content = {
            Column(
                modifier = Modifier.wrapContentWidth(),
                verticalArrangement = Arrangement.spacedBy(8.dp)
            ) {
                val widths = listOf(180.dp, 130.dp, 210.dp, 150.dp)
                widths.forEach { width ->
                    Row(
                        modifier = Modifier
                            .width(IntrinsicSize.Max)
                            .heightIn(min = 48.dp),
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Box(
                            modifier = Modifier
                                .padding(12.dp)
                                .size(20.dp)
                                .background(boneColor, CircleShape)
                        )
                        Box(
                            modifier = Modifier
                                .padding(start = 8.dp)
                                .size(width = width, height = 14.dp)
                                .background(boneColor, shape)
                        )
                    }
                }
            }
        },
        action = {
            Box(
                modifier = Modifier
                    .size(width = 110.dp, height = 40.dp)
                    .background(boneColor, RoundedCornerShape(20.dp))
            )
        },
        footer = {
            Box(
                modifier = Modifier
                    .size(width = 40.dp, height = 14.dp)
                    .background(boneColor, shape)
            )
        }
    )
}

private const val MAX_INQUIRY_LINES = 8
private val BRACKET_PREFIX = Regex("""^\[.*?\]\s*""")

@Composable
@Preview
fun Quiz() {
    Container {
        Quiz(
            {
                IndexedValue(
                    0, Ask(
                        "Inquiry",
                        listOf("Option 1", "Option 2", "Option 3", "Option 4")
                    )
                )
            },
            { Strings.instance },
            { Status.Loaded },
            { 0 to 0 },
            { null },
            { false },
            {},
            {},
            {},
            {})
    }
}

@Composable
@Preview
private fun QuizSkeletonPreview() {
    Container {
        QuizSkeleton()
    }
}
