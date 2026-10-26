package com.tregz.quiz.compose.ui.component

import androidx.compose.foundation.Image
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.layout.wrapContentWidth
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.material3.minimumInteractiveComponentSize
import androidx.compose.runtime.Composable
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.tooling.preview.Preview
import androidx.compose.ui.unit.dp
import com.tregz.quiz.compose.ai.Strings
import com.tregz.quiz.compose.io.model.User
import kotlinx.coroutines.launch
import org.jetbrains.compose.resources.painterResource
import tregz.quiz.compose.generated.resources.Res
import tregz.quiz.compose.generated.resources.ic_account_off
import tregz.quiz.compose.generated.resources.ic_account_on
import tregz.quiz.compose.generated.resources.ic_launcher_blue
import tregz.quiz.compose.generated.resources.ic_question_mark

@Composable
fun Toolbar(
    subject: () -> String,
    user: () -> User,
    strings: () -> Strings,
    toLogin: suspend () -> Unit,
    toQuiz: suspend () -> Unit,
    toSettings: suspend () -> Unit,
    toSubject: (suspend () -> Unit)? = null,
    isLoading: () -> Boolean = { false }
) {
    Box(
        modifier = Modifier.width(380.dp),
        contentAlignment = Alignment.Center
    ) {
        val scope = rememberCoroutineScope()
        HorizontalDivider(
            thickness = 2.dp,
            color = MaterialTheme.colorScheme.primary,
            modifier = Modifier.padding(start = 32.dp, end = 32.dp)
        )
        Row(modifier = Modifier.fillMaxWidth()) {
            Icon(Res.drawable.ic_question_mark,
                strings().btSettingText,
                { scope.launch { toSettings() } })
            Spacer(modifier = Modifier.weight(1f))
            Icon(if (!user().username.isNullOrEmpty())
                    Res.drawable.ic_account_on
                else Res.drawable.ic_account_off,
                strings().btLoginText,
                { scope.launch { toLogin() } })
        }

        BlueLogo(
            isLoading = isLoading,
            contentDescription = strings().txTitle,
            onClick = { scope.launch { toQuiz() } }
        )

        Column(
            modifier = Modifier.wrapContentWidth(),
            horizontalAlignment = Alignment.CenterHorizontally,
        ) {
            Row(modifier = Modifier.width(280.dp)) {
                Text(
                    strings().txTitle,
                    textAlign = TextAlign.Start,
                    style = MaterialTheme.typography.labelMedium,
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis,
                    modifier = Modifier
                        .width(120.dp)
                        .minimumInteractiveComponentSize()
                        .clickable(interactionSource = null, indication = null) { scope.launch { toSettings() } }
                )
                Spacer(modifier = Modifier.width(40.dp))
                Text(
                    user().username ?: strings().txAnonymous,
                    textAlign = TextAlign.End,
                    style = MaterialTheme.typography.labelMedium,
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis,
                    modifier = Modifier
                        .width(120.dp)
                        .minimumInteractiveComponentSize()
                        .clickable(interactionSource = null, indication = null) { scope.launch { toLogin() } }
                )
            }
            Row(modifier = Modifier.width(280.dp)) {
                Text(
                    subject(),
                    textAlign = TextAlign.Start,
                    style = MaterialTheme.typography.labelMedium,
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis,
                    modifier = Modifier
                        .width(120.dp)
                        .minimumInteractiveComponentSize()
                        .clickable(interactionSource = null, indication = null) {
                            scope.launch { (toSubject ?: toSettings).invoke() }
                        }
                )
                Spacer(modifier = Modifier.width(40.dp))
                Text(
                    if (user().username?.isEmpty() == false)
                        strings().btLogoutText else strings().btLoginText,
                    textAlign = TextAlign.End,
                    style = MaterialTheme.typography.labelMedium,
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis,
                    modifier = Modifier
                        .width(120.dp)
                        .minimumInteractiveComponentSize()
                        .clickable(interactionSource = null, indication = null) { scope.launch { toLogin() } }
                )
            }
        }
    }
}

@Composable
@Preview
fun Toolbar() {
    Toolbar(
        { "The Beatles" },
        { User(null, null, null) },
        { Strings.instance },
        {},
        {},
        {})
}