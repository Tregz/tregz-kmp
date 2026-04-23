package com.tregz.compose.ui

import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.FlowColumn
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.IntrinsicSize
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.layout.wrapContentWidth
import androidx.compose.foundation.text.TextAutoSize
import androidx.compose.material3.Button
import androidx.compose.material3.RadioButton
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.tooling.preview.Preview
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.em
import androidx.compose.ui.unit.sp
import com.tregz.compose.ui.components.Container
import com.tregz.compose.ui.components.Layout
import com.tregz.compose.er.Ask
import com.tregz.compose.ai.Strings
import com.tregz.compose.er.Trivia
import com.tregz.compose.er.User
import kotlinx.coroutines.launch
import kotlin.collections.set

@Composable
fun Quiz(
    trivia: () -> Trivia,
    user: () -> User,
    question: () -> IndexedValue<Ask>,
    strings: () -> Strings,
    toNext: (Boolean) -> Unit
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
                    autoSize = TextAutoSize.StepBased(minFontSize = 8.sp, maxFontSize = 16.sp),
                    style = TextStyle(lineHeight = 1.5.em)
                )
            }
        }, {
            FlowColumn(modifier = Modifier.wrapContentWidth()) {
                question().value.answers.forEach { option ->
                    FlowRow(
                        modifier = Modifier.width(IntrinsicSize.Max),
                        itemVerticalAlignment = Alignment.CenterVertically
                    ) {
                        RadioButton(
                            modifier = Modifier.height(36.dp),
                            selected = selected.value == option,
                            onClick = { selected.value = option })

                        Text(
                            option.first, modifier = Modifier.weight(1f).clickable(
                                interactionSource = null,
                                indication = null,
                                onClick = { selected.value = option  }),
                            fontWeight = if (isAnswerRevealed &&
                                question().value.answers.first { it.second }.first == option.first
                            )
                                FontWeight.Bold else FontWeight.Normal
                        )
                    }
                }
            }
        }, {
            Button(onClick = {
                isAnswerRevealed = !isAnswerRevealed
                if (isAnswerRevealed) {
                    val success = selected.value?.second ?: false
                    user().board(trivia().id).scores[question().index.toString()] = success
                    trivia().id?.let {
                        user().quizzes[it] = user().board(trivia().id).points
                    }
                    points = user().board(trivia().id).points
                    answered = user().board(trivia().id).answered
                } else {
                    toNext(selected.value?.second ?: false)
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
            {})
    }
}