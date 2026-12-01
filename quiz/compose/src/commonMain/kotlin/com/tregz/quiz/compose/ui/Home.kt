package com.tregz.quiz.compose.ui

import androidx.compose.animation.AnimatedContent
import androidx.compose.animation.core.FastOutSlowInEasing
import androidx.compose.animation.core.tween
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.animation.slideInVertically
import androidx.compose.animation.slideOutVertically
import androidx.compose.animation.togetherWith
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.pager.HorizontalPager
import androidx.compose.foundation.pager.rememberPagerState
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.runtime.Composable
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.retain.retain
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.tooling.preview.Preview
import androidx.compose.ui.unit.dp
import com.tregz.quiz.compose.ai.Intelligence
import com.tregz.quiz.compose.ai.IntelligencePreview
import com.tregz.quiz.compose.ai.Resources
import com.tregz.quiz.compose.di.runtime
import com.tregz.quiz.compose.io.Initializer
import com.tregz.quiz.compose.io.Presenter
import com.tregz.quiz.compose.io.cloud.CloudBackend
import com.tregz.quiz.compose.io.cloud.CloudBackendPreview
import com.tregz.quiz.compose.io.model.Status
import com.tregz.quiz.compose.ui.component.Toolbar
import com.tregz.quiz.compose.ui.popup.PopupFailure
import kotlinx.coroutines.launch

// A floor, not a fixed height: long questions or large fonts grow the pager instead of clipping.
private val PAGER_MIN_HEIGHT = 420.dp

@Composable
fun Home(initializer: Initializer, backend: CloudBackend, intelligence: Intelligence) {
    val resources = retain {
        Resources(
            backend, intelligence
        )
    }
    val presenter = retain {
        Presenter(
            initializer,
            backend,
            intelligence,
            { resources.strings.value })
    }
    val players by presenter.players.collectAsState()
    val question by presenter.question.collectAsState()
    val strings by resources.strings.collectAsState()
    val subject by presenter.subject.collectAsState()
    val trivia by presenter.trivia.collectAsState()
    val user by presenter.user.collectAsState()
    val score by presenter.score.collectAsState()
    val selected by presenter.selected.collectAsState()
    val revealed by presenter.revealed.collectAsState()
    val status by presenter.status.collectAsState()
    val catalog by presenter.catalog.collectAsState()
    val groupCode by presenter.groupCode.collectAsState()
    val context = runtime.getContext()
    // Out of the composition body: observed once per Activity, and cancelled with it.
    LaunchedEffect(context) { presenter.member(context) }
    // Hoisted from the Profile page, which the pager may dispose before a login failure arrives.
    var failure by remember { mutableStateOf("") }
    var showDialog by remember { mutableStateOf(false) }

    Theme {
        val scope = rememberCoroutineScope()
        var isScoreboardVisible by remember { mutableStateOf(false) }
        var toQuizAction: () -> Unit = {}

        val subjectPane: @Composable () -> Unit = {
            Subject(
                { subject },
                catalog = { catalog },
                strings = { strings },
                onSelect = { selection ->
                    scope.launch {
                        toQuizAction()
                        // A failed load keeps the previous quiz, so say why instead of switching back silently.
                        val response = presenter.submit(selection, true)
                        if (response.isFailure) {
                            failure = response.error ?: strings.txQuizLoadFailure
                            showDialog = true
                        }
                    }
                },
                onEvaluate = { candidate ->
                    presenter.evaluate(candidate)
                }
            )
        }
        val scoreboardPane: @Composable () -> Unit = {
            Scoreboard(
                { groupCode },
                { players },
                { strings },
                { trivia },
                onBack = { isScoreboardVisible = false },
                onSuggest = { presenter.suggest() },
                onGroupChanged = { code -> presenter.join(code) },
                onReloadTranslations = {
                    presenter.translate(trivia)
                }
            )
        }
        val quizPane: @Composable () -> Unit = {
            Quiz(
                { question },
                { strings },
                { status },
                { score },
                { selected },
                { revealed },
                { presenter.select(it) },
                { presenter.reveal() },
                { presenter.next() },
                {
                    resources.retry()
                    presenter.retry()
                },
                onScoreClick = {
                    isScoreboardVisible = true
                    presenter.update()
                })
        }
        val quizContent: @Composable () -> Unit = {
            AnimatedContent(
                targetState = isScoreboardVisible,
                transitionSpec = {
                    if (targetState) {
                        (slideInVertically(
                            animationSpec = tween(durationMillis = 350, easing = FastOutSlowInEasing),
                            initialOffsetY = { fullHeight -> fullHeight }
                        ) + fadeIn(
                            animationSpec = tween(durationMillis = 350)
                        )).togetherWith(
                            fadeOut(animationSpec = tween(durationMillis = 300))
                        )
                    } else {
                        fadeIn(animationSpec = tween(durationMillis = 300)).togetherWith(
                            slideOutVertically(
                                animationSpec = tween(durationMillis = 350, easing = FastOutSlowInEasing),
                                targetOffsetY = { fullHeight -> fullHeight }
                            ) + fadeOut(animationSpec = tween(durationMillis = 350))
                        )
                    }
                },
                label = "QuizToScoreboard"
            ) { showScoreboard ->
                if (showScoreboard) {
                    scoreboardPane()
                } else {
                    quizPane()
                }
            }
        }
        val profilePane: @Composable () -> Unit = {
            Profile(
                { user },
                { strings },
                { trivia },
                {
                    presenter.login(context) { error ->
                        failure = error
                        showDialog = true
                    }
                },
                {
                    presenter.first(it)
                })
        }

        if (showDialog) {
            PopupFailure(
                failure.ifEmpty { strings.txErrorTitle },
                { strings },
                { showDialog = false }
            )
        }

        Column(
            modifier = Modifier.fillMaxSize().verticalScroll(rememberScrollState()),
            horizontalAlignment = Alignment.CenterHorizontally,
            verticalArrangement = Arrangement.Center
        ) {
            Spacer(modifier = Modifier.height(24.dp))

            val state = rememberPagerState(pageCount = { Route.entries.size }, initialPage = Route.Quiz.page)
            LaunchedEffect(state.currentPage) {
                if (state.currentPage != Route.Quiz.page) isScoreboardVisible = false
            }
            // targetPage, not currentPage: a tap mid-animation must not flip the direction.
            val toLogin = suspend {
                isScoreboardVisible = false
                if (state.targetPage != Route.Profile.page) {
                    state.animateScrollToPage(Route.Profile.page)
                } else {
                    state.animateScrollToPage(Route.Quiz.page)
                }
            }
            val toQuiz = suspend {
                isScoreboardVisible = false
                if (state.targetPage != Route.Quiz.page) {
                    state.animateScrollToPage(Route.Quiz.page)
                }
            }
            // The subject picker replaces the former settings page as the subject configuration.
            val toSubject = suspend {
                isScoreboardVisible = false
                if (state.targetPage != Route.Subject.page) {
                    state.animateScrollToPage(Route.Subject.page)
                } else {
                    state.animateScrollToPage(Route.Quiz.page)
                }
            }

            toQuizAction = { scope.launch { toQuiz() } }

            Toolbar(
                { subject },
                { user },
                { strings },
                toLogin,
                toQuiz,
                toSubject,
                isLoading = { status == Status.Loading }
            )

            HorizontalPager(
                state = state,
                modifier = Modifier.fillMaxWidth().heightIn(min = PAGER_MIN_HEIGHT),
                verticalAlignment = Alignment.Top
            ) { page ->
                Box(contentAlignment = Alignment.TopCenter, modifier = Modifier.fillMaxWidth()) {
                    when (page) {
                        Route.Subject.page -> subjectPane()
                        Route.Quiz.page -> quizContent()
                        Route.Profile.page -> profilePane()
                    }
                }
            }
        }
    }
}

@Preview
@Composable
fun HomePreview() {
    Home(Initializer(), CloudBackendPreview(), IntelligencePreview())
}
