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
import androidx.compose.foundation.text.KeyboardOptions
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
import androidx.compose.ui.text.input.KeyboardType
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
import tregz.quiz.compose.generated.resources.ic_undo

private const val MAX_CODE_LENGTH = 8
private const val MIN_CODE_LENGTH = 3

/**
 * Leaderboard of the current quiz: all players, or the members of the group [group] when set.
 * A blank code returns to all scores; a new code creates the group, an existing one joins it.
 */
@Composable
fun Scoreboard(
    group: () -> String?,
    players: () -> List<User>,
    strings: () -> Strings,
    trivia: () -> Trivia,
    onBack: () -> Unit,
    onSuggest: suspend () -> String,
    onGroupChanged: suspend (String?) -> Boolean,
    onReloadTranslations: () -> Unit,
) {
    Layout({
        Row(verticalAlignment = Alignment.CenterVertically) {
            val scope = rememberCoroutineScope()
            var code by remember(group()) { mutableStateOf(group().orEmpty()) }
            var isEditing by remember { mutableStateOf(false) }
            var isProgressShown by remember { mutableStateOf(false) }
            var isCodeError by remember { mutableStateOf(false) }

            fun onEditingStart() {
                code = group().orEmpty()
                isCodeError = false
                isEditing = true
                if (code.isNotEmpty()) return
                isProgressShown = true
                scope.launch {
                    try {
                        val suggested = onSuggest()
                        // Typing during the lookup wins over the suggestion.
                        if (isEditing && code.isEmpty()) code = suggested
                    } catch (ex: CancellationException) {
                        throw ex
                    } catch (ex: Throwable) {
                        console.log("Scoreboard", "Suggest", ex.message)
                    } finally {
                        isProgressShown = false
                    }
                }
            }

            fun onEditingEnd() {
                isEditing = false
            }

            if (isEditing) {
                Icon(Res.drawable.ic_undo, strings().btUndo) {
                    code = group().orEmpty()
                    isCodeError = false
                    onEditingEnd()
                }
            } else {
                Icon(Res.drawable.ic_undo, strings().btBack) {
                    onBack()
                }
            }

            Column {
                if (isEditing) {
                    OutlinedTextField(
                        modifier = Modifier.width(240.dp),
                        value = code,
                        onValueChange = { text ->
                            code = text.filter { it in '0'..'9' }.take(MAX_CODE_LENGTH)
                            isCodeError = false
                        },
                        label = { Text(strings().tfGroupLabel) },
                        placeholder = { Text(strings().txAllScores) },
                        isError = isCodeError,
                        supportingText = {
                            if (isCodeError) Text(strings().tfGroupError)
                        },
                        keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Number),
                        singleLine = true
                    )
                } else {
                    val label = group()?.let { "${strings().txGroup} $it" } ?: strings().txAllScores
                    GroupChip(label, onClick = ::onEditingStart)
                    Spacer(modifier = Modifier.height(8.dp))
                }
            }

            val resource = if (isEditing) Res.drawable.ic_done else Res.drawable.ic_edit
            val description = if (isEditing) strings().btDone else strings().btEdit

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
                        val candidate = code.trim().ifEmpty { null }
                        if (candidate != null &&
                            (candidate.length < MIN_CODE_LENGTH || candidate.startsWith('0'))
                        ) {
                            isCodeError = true
                        } else if (candidate != group()) {
                            isProgressShown = true
                            scope.launch {
                                try {
                                    if (onGroupChanged(candidate)) {
                                        onEditingEnd()
                                    } else {
                                        isCodeError = true
                                    }
                                } catch (ex: CancellationException) {
                                    throw ex
                                } catch (ex: Throwable) {
                                    console.log("Scoreboard", "Done", ex.message)
                                    isCodeError = true
                                } finally {
                                    isProgressShown = false
                                }
                            }
                        } else {
                            onEditingEnd()
                        }
                    } else {
                        onEditingStart()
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
            val id = trivia().id
            for (i in rows.indices) {
                val player = currentPlayers.getOrNull(i)
                val text = if (player != null) {
                    // Group members carry only their quiz total; full profiles also carry boards.
                    val points = id?.let { player.quizzes[it] } ?: player.points(id)
                    "${rows[i]}: ${player.name ?: strings().txAnonymous}. ${strings().txScore}: $points"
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
private fun GroupChip(label: String, onClick: () -> Unit = {}) {
    Text(
        label,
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
fun Scoreboard() {
    Container {
        val user = User(null, null, null)
        Scoreboard(
            { null },
            { emptyList() },
            { Strings.instance },
            { Trivia("The Beatles", emptyList()) { user } },
            {},
            { "101" },
            { true },
            {})
    }
}
