package com.tregz.compose.ui

import androidx.compose.foundation.layout.FlowColumn
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.IntrinsicSize
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.layout.wrapContentWidth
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
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.LinkAnnotation
import androidx.compose.ui.text.SpanStyle
import androidx.compose.ui.text.buildAnnotatedString
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.withLink
import androidx.compose.ui.text.withStyle
import androidx.compose.ui.tooling.preview.Preview
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.tregz.compose.ui.components.Container
import com.tregz.compose.ui.components.Layout
import com.tregz.compose.ui.popups.Clipboard
import com.tregz.compose.ui.popups.Failure
import com.tregz.reusable.er.Difficulty
import com.tregz.reusable.er.Strings
import com.tregz.reusable.er.Trivia
import com.tregz.reusable.er.User

@Composable
fun Profile(
    user: () -> User,
    strings: () -> Strings,
    trivia: () -> Trivia,
    toAuth: () -> Unit,
    onMix: (Int) -> Unit
) {
    Layout({
        Text(
            strings().tvDifficulty,
            textAlign = TextAlign.Center,
            fontWeight = FontWeight.Bold,
            modifier = Modifier.padding(end = 72.dp, start = 72.dp)
        )
    }, {
        val difficulty = Difficulty.entries[user().board(trivia().id).level]
        val selected = remember { mutableStateOf(difficulty) }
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
//                                    if (username.isEmpty())
//                                        isUsernameError = true
//                                    else if (email.isEmpty())
//                                        isEmailError = true
//                                    else {
//
//                                    }
            content = {
                Text(
                    // Guard Firebase access in Preview mode
                    //if (!isPreview && Firebase.auth.currentUser?.email != null)
                    if (user().username?.isEmpty() == false)
                        strings().btLogoutText
                    else strings().btLoginText
                )
            }
        )
    }, {
        Text(buildAnnotatedString {
            withStyle(SpanStyle(Color.DarkGray, 14.sp, FontWeight.Light)) {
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