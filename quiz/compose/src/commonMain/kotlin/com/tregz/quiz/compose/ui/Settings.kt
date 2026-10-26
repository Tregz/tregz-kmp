package com.tregz.quiz.compose.ui

import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.EnterTransition
import androidx.compose.animation.ExitTransition
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.layout.wrapContentHeight
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Button
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.LinkAnnotation
import androidx.compose.ui.text.SpanStyle
import androidx.compose.ui.text.buildAnnotatedString
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.text.withLink
import androidx.compose.ui.text.withStyle
import androidx.compose.ui.tooling.preview.Preview
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.tregz.quiz.compose.ai.Strings
import com.tregz.quiz.compose.ai.Translator
import com.tregz.quiz.compose.di.console
import com.tregz.quiz.compose.di.language
import com.tregz.quiz.compose.io.Response
import com.tregz.quiz.compose.io.model.Trivia
import com.tregz.quiz.compose.io.model.User
import com.tregz.quiz.compose.ui.component.Container
import com.tregz.quiz.compose.ui.component.Icon
import com.tregz.quiz.compose.ui.component.Layout
import com.tregz.quiz.compose.ui.popup.PopupClipboard
import kotlinx.coroutines.CancellationException
import kotlinx.coroutines.launch
import tregz.quiz.compose.generated.resources.Res
import tregz.quiz.compose.generated.resources.ic_done
import tregz.quiz.compose.generated.resources.ic_edit
import tregz.quiz.compose.generated.resources.ic_quiz
import tregz.quiz.compose.generated.resources.ic_undo

private const val MAX_SUBJECT_LENGTH = 80

@Composable
fun Settings(
    subject: () -> String,
    onOpenSubject: () -> Unit = {},
    players: () -> List<User>,
    strings: () -> Strings,
    trivia: () -> Trivia,
    onSubjectChanged: suspend (String, Boolean) -> Response<String>,
    onReloadTranslations: () -> Unit,
) {
    Layout({
        Row(verticalAlignment = Alignment.CenterVertically) {
            val scope = rememberCoroutineScope()
            var subject by remember(subject()) { mutableStateOf(subject()) }
            var isEditing by remember { mutableStateOf(false) }
            var isProgressShown by remember { mutableStateOf(false) }
            var isSubjectError by remember { mutableStateOf(false) }

            if (isEditing) {
                Icon(Res.drawable.ic_undo, strings().btUndo) {
                    subject = subject()
                    isSubjectError = false
                }
            } else {
                Icon(Res.drawable.ic_quiz, strings().tfSubjectLabel) {
                    onOpenSubject()
                }
            }

            Column {
                if (isEditing) {
                    OutlinedTextField(
                        modifier = Modifier.width(240.dp),
                        value = subject,
                        onValueChange = { text ->
                            subject = text.take(MAX_SUBJECT_LENGTH)
                            isSubjectError = false
                        },
                        label = { Text(strings().tfSubjectLabel) },
                        placeholder = { Text(strings().tfSubjectLabel) },
                        isError = isSubjectError,
                        supportingText = {
                            if (isSubjectError) Text(strings().tfSubjectError)
                        },
                        singleLine = true
                    )
                } else {
                    SubjectChip(subject, onClick = onOpenSubject)
                    Spacer(modifier = Modifier.height(8.dp))
                }
            }

            var resource by remember { mutableStateOf(Res.drawable.ic_edit) }
            val description = if (isEditing) strings().btDone else strings().btEdit

            fun onEditingEnd() {
                isEditing = !isEditing
                resource = if (isEditing) Res.drawable.ic_done else Res.drawable.ic_edit
            }

            AnimatedVisibility(
                visible = isProgressShown,
                enter = EnterTransition.None,
                exit = ExitTransition.None
            ) {
                Box(
                    contentAlignment = Alignment.Center,
                    modifier = Modifier.size(48.dp).padding(8.dp)
                ) {
                    CircularProgressIndicator(
                        modifier = Modifier.width(24.dp).padding(top = 12.dp),
                        color = MaterialTheme.colorScheme.secondary,
                        trackColor = MaterialTheme.colorScheme.surfaceVariant,
                        strokeWidth = 4.dp
                    )
                }
            }
            if (!isProgressShown) {
                Icon(resource, description) {
                    if (isEditing) {
                        val candidate = subject.trim().take(MAX_SUBJECT_LENGTH)
                        if (candidate.isEmpty()) {
                            isSubjectError = true
                        } else if (subject() != candidate) {
                            isProgressShown = true
                            scope.launch {
                                try {
                                    val response = onSubjectChanged(candidate, false)
                                    if (response.isFailure) {
                                        isSubjectError = true
                                    } else {
                                        response.result?.let { subject = it }
                                        onEditingEnd()
                                    }
                                } catch (ex: CancellationException) {
                                    throw ex
                                } catch (ex: Throwable) {
                                    console.log("Settings", "Done", ex.message)
                                    isSubjectError = true
                                } finally {
                                    isProgressShown = false
                                }
                            }
                        } else {
                            onEditingEnd()
                        }
                    } else {
                        onEditingEnd()
                    }
                }
            }
        }
    }, {
        Column(horizontalAlignment = Alignment.CenterHorizontally) {
            val rows = listOf(
                strings().txFirst,
                strings().txSecond,
                strings().txThird,
                strings().txFourth
            )
            val currentPlayers = players()
            for (i in rows.indices) {
                val player = currentPlayers.getOrNull(i)
                val text = if (player != null) {
                    "${rows[i]}: ${player.name ?: strings().txAnonymous}. ${strings().txScore}: ${player.points(trivia().id)}"
                } else {
                    "${rows[i]}: ${strings().txNoScoreYet}"
                }
                Text(text, modifier = Modifier.height(36.dp))
            }
        }
    }, {
        var showDialog by remember { mutableStateOf(false) }
        if (showDialog) {
            PopupClipboard("https://tregz.com/?quiz=${trivia().name.encodeUrlComponent()}", strings) {
                showDialog = false
            }
        }
        Button(
            onClick = { showDialog = true },
            content = { Text(strings().btShareText) }
        )
    }, {
        if (language.code != "en" && !trivia().translated) {
            AnimatedVisibility(
                visible = Translator.isTranslating,
                enter = EnterTransition.None,
                exit = ExitTransition.None
            ) {
                Text(strings().tvLoadingText)
            }

            if (!Translator.isTranslating) {
                val muted = MaterialTheme.colorScheme.onSurfaceVariant
                Text(
                    text = buildAnnotatedString {
                        withStyle(SpanStyle(muted, 14.sp, FontWeight.Light)) {
                            if (language.code != "en" && !trivia().translated)
                                append(strings().txNoTranslationYet + " ")
                            withLink(
                                LinkAnnotation.Clickable(
                                    tag = "translations",
                                    linkInteractionListener = {
                                        onReloadTranslations()
                                    })
                            ) {
                                append(strings().txRequest)
                            }
                        }
                    }
                )
            }
        } else {
            Text(
                strings().txAbout,
                textAlign = TextAlign.Center,
                fontWeight = FontWeight.Bold,
                modifier = Modifier.padding(end = 72.dp, start = 72.dp))
        }
    })
}

@Composable
private fun SubjectChip(subject: String, onClick: () -> Unit = {}) {
    Text(
        subject,
        maxLines = 2,
        overflow = TextOverflow.Ellipsis,
        color = Color.White,
        modifier = Modifier.width(240.dp).heightIn(min = 56.dp)
            .background(Color(0xFFCE9720), RoundedCornerShape(10))
            .clickable(onClick = onClick)
            .padding(start = 16.dp, end = 16.dp, top = 8.dp, bottom = 8.dp)
            .wrapContentHeight(align = Alignment.CenterVertically)
    )
}

@Composable
@Preview
fun Settings() {
    Container {
        val user = User(null, null, null)
        Settings(
            { "The Beatles" },
            {},
            { emptyList() },
            { Strings.instance },
            { Trivia("The Beatles", emptyList()) { user } },
            { _,_ -> Response() },
            {})
    }
}
