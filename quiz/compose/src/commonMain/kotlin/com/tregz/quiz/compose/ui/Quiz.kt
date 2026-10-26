package com.tregz.quiz.compose.ui

import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.FlowColumn
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.IntrinsicSize
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.layout.wrapContentWidth
import androidx.compose.foundation.selection.selectable
import androidx.compose.foundation.text.TextAutoSize
import androidx.compose.material3.Button
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.RadioButton
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.tooling.preview.Preview
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.em
import androidx.compose.ui.unit.sp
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
    onRetry: () -> Unit
) {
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
            Text("${score().first}/${score().second}")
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
