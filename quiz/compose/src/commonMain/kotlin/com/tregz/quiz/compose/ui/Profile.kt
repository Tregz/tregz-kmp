package com.tregz.quiz.compose.ui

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
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.RadioButton
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.LinkAnnotation
import androidx.compose.ui.text.SpanStyle
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.buildAnnotatedString
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.withLink
import androidx.compose.ui.text.withStyle
import androidx.compose.ui.tooling.preview.Preview
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.em
import androidx.compose.ui.unit.sp
import com.tregz.quiz.compose.ui.component.Container
import com.tregz.quiz.compose.ui.component.Layout
import com.tregz.quiz.compose.io.model.Difficulty
import com.tregz.quiz.compose.ai.Strings
import com.tregz.quiz.compose.io.model.Trivia
import com.tregz.quiz.compose.io.model.User

@Composable
fun Profile(
    user: () -> User,
    strings: () -> Strings,
    trivia: () -> Trivia,
    toAuth: () -> Unit,
    onMix: (Int) -> Unit
) {
    Layout({
        BoxWithConstraints {
            val padding = if (maxWidth > 360.dp) (maxWidth - 360.dp) / 2 else 0.dp
            Text(
                strings().tvDifficulty,
                textAlign = TextAlign.Center,
                fontWeight = FontWeight.Bold,
                modifier = Modifier.padding(horizontal = padding),
                autoSize = TextAutoSize.StepBased(minFontSize = 14.sp, maxFontSize = 16.sp),
                style = TextStyle(lineHeight = 1.5.em)
            )
        }
    }, {
        val difficulty = Difficulty.entries
            .getOrElse(user().board(trivia().id).level) { Difficulty.Default }
        val selected = remember(trivia().id) { mutableStateOf(difficulty) }
        val difficulties: Map<Difficulty, String> = mapOf(
            Difficulty.Easy to strings().txDifficultyEasy,
            Difficulty.Default to strings().txDifficultyMedium,
            Difficulty.Hard to strings().txDifficultyHard,
            Difficulty.Expert to strings().txDifficultyExpert
        )
        FlowColumn(modifier = Modifier.wrapContentWidth()) {
            difficulties.forEach { option ->
                FlowRow(
                    modifier = Modifier.width(IntrinsicSize.Max),
                    itemVerticalAlignment = Alignment.CenterVertically
                ) {
                    RadioButton(
                        modifier = Modifier.height(36.dp),
                        selected = selected.value == option.key,
                        onClick = {
                            if (selected.value != option.key) {
                                selected.value = option.key
                                onMix(option.key.ordinal)
                            }
                        })

                    Text(
                        option.value, modifier = Modifier.weight(1f),
                        fontWeight = if (selected.value == option.key)
                            FontWeight.Bold else FontWeight.Normal
                    )
                }
            }
        }
    }, {
        Button(
            onClick = toAuth,
            content = {
                Text(
                    if (!user().username.isNullOrEmpty())
                        strings().btLogoutText
                    else strings().btLoginText
                )
            }
        )
    }, {
        val muted = MaterialTheme.colorScheme.onSurfaceVariant
        Text(buildAnnotatedString {
            withStyle(SpanStyle(muted, 14.sp, FontWeight.Light)) {
                append("* ")
                withLink(LinkAnnotation.Url("https://tregz.com/privacy.html")) {
                    append(strings().txPrivacyPolicy)
                }
            }
        })
    })
}

@Composable
@Preview
fun Profile() {
    Container {
        val user = User(null, null, null)
        Profile(
            { user },
            { Strings.instance },
            { Trivia("The Beatles", emptyList(), { user }) },
            {},
            {})
    }
}