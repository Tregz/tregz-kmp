package com.tregz.quiz.compose.ui

import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.FlowColumn
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.IntrinsicSize
import androidx.compose.foundation.layout.Spacer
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
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.tooling.preview.Preview
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.em
import androidx.compose.ui.unit.sp
import com.tregz.quiz.compose.ai.Strings
import com.tregz.quiz.compose.io.model.Ask
import com.tregz.quiz.compose.io.model.Trivia
import com.tregz.quiz.compose.io.model.User
import com.tregz.quiz.compose.ui.component.Container
import com.tregz.quiz.compose.ui.component.Layout

@Composable
fun Quiz(
    trivia: () -> Trivia,
    user: () -> User,
    question: () -> IndexedValue<Ask>,
    strings: () -> Strings,
    record: (Boolean, onUpdated: () -> Unit) -> Unit,
    toNext: () -> Unit
) {
    var isAnswerRevealed by remember { mutableStateOf(false) }
    val selected = remember { mutableStateOf<Pair<String, Boolean>?>(null) }
    var points by remember { mutableStateOf(user().board(trivia().id).points) }
    var answered by remember { mutableStateOf(user().board(trivia().id).answered) }
    Layout(
        {
            BoxWithConstraints {
                val padding = if (maxWidth > 360.dp) (maxWidth - 360.dp) / 2 else 0.dp
                Text(
                    question().value.inquiry,
                    textAlign = TextAlign.Center,
                    fontWeight = FontWeight.Bold,
                    modifier = Modifier.padding(horizontal = padding),
                    autoSize = TextAutoSize.StepBased(minFontSize = 14.sp, maxFontSize = 16.sp),
                    style = TextStyle(lineHeight = 1.5.em)
                )
            }
        }, {
            FlowColumn(modifier = Modifier.wrapContentWidth()) {
                question().value.answers.forEach { option ->
                    val isSelected = selected.value == option
                    FlowRow(
                        modifier = Modifier
                            .width(IntrinsicSize.Max)
                            .heightIn(min = 48.dp)
                            .selectable(
                                selected = isSelected,
                                onClick = { selected.value = option },
                                role = Role.RadioButton
                            ),
                        itemVerticalAlignment = Alignment.CenterVertically
                    ) {
                        RadioButton(
                            selected = isSelected,
                            onClick = null
                        )

                        val isCorrect = isAnswerRevealed &&
                            question().value.answers.first { it.second }.first == option.first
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
        }, {
            Button(onClick = {
                isAnswerRevealed = !isAnswerRevealed
                if (isAnswerRevealed) {
                    record(selected.value?.second ?: false) {
                        points = user().board(trivia().id).points
                        answered = user().board(trivia().id).answered
                    }
                } else {
                    toNext()
                    selected.value = null
                }
            }) {
                Text(
                    if (isAnswerRevealed)
                        strings().btReloadText
                    else strings().btRevealText
                )
            }
        }, {
            Text("$points/$answered")
        }
    )
}

@Composable
@Preview
fun Quiz() {
    Container {
        val user = User(null, null, null)
        Quiz(
            { Trivia("The Beatles", emptyList(), { user }) },
            { user },
            {
                IndexedValue(
                    0, Ask(
                        "Inquiry",
                        listOf("Option 1", "Option 2", "Option 3", "Option 4")
                    )
                )
            },
            { Strings.instance },
            { _, _ -> },
            {})
    }
}