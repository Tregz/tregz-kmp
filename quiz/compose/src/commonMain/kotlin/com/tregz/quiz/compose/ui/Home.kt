package com.tregz.quiz.compose.ui

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.BoxWithConstraints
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
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.retain.retain
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.tooling.preview.Preview
import androidx.compose.ui.unit.dp
import com.tregz.quiz.compose.ai.Intelligence
import com.tregz.quiz.compose.ai.IntelligencePreview
import com.tregz.quiz.compose.ai.Resources
import com.tregz.quiz.compose.di.console
import com.tregz.quiz.compose.di.runtime
import com.tregz.quiz.compose.io.Initializer
import com.tregz.quiz.compose.io.Presenter
import com.tregz.quiz.compose.io.cloud.CloudBackend
import com.tregz.quiz.compose.io.cloud.CloudBackendPreview
import com.tregz.quiz.compose.ui.component.Toolbar
import com.tregz.quiz.compose.ui.popup.PopupFailure

private val TWO_PANE_WIDTH = 840.dp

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
    presenter.member(runtime.getContext())

    val isPreview = runtime.isPreview()
    console.log("Home", "Create", "isPreview $isPreview")

    Theme {
        BoxWithConstraints(Modifier.fillMaxSize()) {
            // Width is measured inside the density scale, so a phone stays single-pane and a tablet
            // or desktop window shows Quiz next to Settings and Profile.
            val isTwoPane = maxWidth >= TWO_PANE_WIDTH
            val settingsPane: @Composable () -> Unit = {
                Settings(
                    { subject },
                    { presenter.all() },
                    { players },
                    { strings },
                    { trivia },
                    { subject, isValid ->
                        presenter.submit(subject, isValid)
                    }, {
                        presenter.translate(trivia)
                    })
            }
            val quizPane: @Composable () -> Unit = {
                Quiz(
                    { trivia },
                    { user },
                    { question },
                    { strings },
                    { success, onUpdated -> presenter.record(success, { onUpdated() }) },
                    { presenter.next() })
            }
            val profilePane: @Composable () -> Unit = {
                val context = runtime.getContext()
                var failure by remember { mutableStateOf(strings.txErrorTitle) }
                var showDialog by remember { mutableStateOf(false) }
                if (showDialog) {
                    PopupFailure(
                        failure,
                        { strings },
                        { showDialog = false }
                    )
                }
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

            Column(
                modifier = Modifier.fillMaxSize().verticalScroll(rememberScrollState()),
                horizontalAlignment = Alignment.CenterHorizontally,
                verticalArrangement = Arrangement.Center
            ) {
                Spacer(modifier = Modifier.height(24.dp))

                val state = rememberPagerState(pageCount = { Route.entries.size }, initialPage = Route.Quiz.page)
                val toLogin = suspend {
                    if (!isTwoPane) {
                        if (state.currentPage != Route.Profile.page) {
                            state.animateScrollToPage(Route.Profile.page)
                        } else {
                            state.animateScrollToPage(Route.Quiz.page)
                        }
                    }
                }
                val toQuiz = suspend {
                    if (!isTwoPane && state.currentPage != Route.Quiz.page) {
                        state.animateScrollToPage(Route.Quiz.page)
                    }
                }
                val toSettings = suspend {
                    if (isTwoPane) {
                        presenter.update()
                    } else if (state.currentPage != Route.Settings.page) {
                        state.animateScrollToPage(Route.Settings.page)
                        presenter.update()
                    } else {
                        state.animateScrollToPage(Route.Quiz.page)
                    }
                }
                Toolbar(
                    { subject },
                    { user },
                    { strings },
                    toLogin,
                    toQuiz,
                    toSettings
                )

                Spacer(modifier = Modifier.height(4.dp))

                if (isTwoPane) {
                    Row(
                        modifier = Modifier.fillMaxWidth().padding(horizontal = 24.dp),
                        horizontalArrangement = Arrangement.spacedBy(24.dp),
                        verticalAlignment = Alignment.Top
                    ) {
                        Box(modifier = Modifier.weight(1.4f), contentAlignment = Alignment.TopCenter) {
                            quizPane()
                        }
                        Column(
                            modifier = Modifier.weight(1f),
                            horizontalAlignment = Alignment.CenterHorizontally,
                            verticalArrangement = Arrangement.spacedBy(24.dp)
                        ) {
                            settingsPane()
                            profilePane()
                        }
                    }
                } else {
                    HorizontalPager(
                        state = state,
                        modifier = Modifier.heightIn(300.dp),
                        verticalAlignment = Alignment.CenterVertically
                    ) { page ->
                        Box(contentAlignment = Alignment.Center, modifier = Modifier.fillMaxWidth()) {
                            when (page) {
                                Route.Settings.page -> settingsPane()
                                Route.Quiz.page -> quizPane()
                                Route.Profile.page -> profilePane()
                            }
                        }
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
