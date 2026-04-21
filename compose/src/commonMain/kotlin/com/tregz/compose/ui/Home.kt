package com.tregz.compose.ui

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.safeContentPadding
import androidx.compose.foundation.pager.HorizontalPager
import androidx.compose.foundation.pager.rememberPagerState
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.runtime.Composable
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.retain.retain
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.paint
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.tooling.preview.Preview
import androidx.compose.ui.unit.dp
import com.tregz.compose.di.Intelligence
import com.tregz.compose.di.IntelligencePreview
import com.tregz.compose.di.runtime
import com.tregz.compose.io.Presenter
import com.tregz.compose.ui.components.Toolbar
import com.tregz.compose.ui.popups.Failure
import com.tregz.reusable.di.Backend
import com.tregz.reusable.di.BackendPreview
import com.tregz.reusable.di.console
import com.tregz.reusable.er.Initializer
import org.jetbrains.compose.resources.painterResource
import tregz.compose.generated.resources.Res
import tregz.compose.generated.resources.bg_launcher_gold

@Composable
fun Home(initializer: Initializer, backend: Backend, intelligence: Intelligence) {
    val presenter = retain { Presenter(initializer, backend, intelligence) }
    val players by presenter.players.collectAsState()
    val question by presenter.question.collectAsState()
    val strings by presenter.strings.collectAsState()
    val subject by presenter.subject.collectAsState()
    val trivia by presenter.trivia.collectAsState()
    val user by presenter.user.collectAsState()
    presenter.reauth(runtime.getContext())

    val isPreview = runtime.isPreview()
    console.log("Home", "Create","isPreview $isPreview")

    MaterialTheme(colorScheme = MaterialTheme.colorScheme.copy(
        primaryContainer = Color(0xFFECECEC),
        onSurfaceVariant = Color(0xFF916A17),
        onPrimaryContainer = Color(0xFF492D0B),
        primary = Color(0xFF214463)
    )) {
        Surface(color = MaterialTheme.colorScheme.primaryContainer,
            modifier = Modifier.fillMaxSize()
        ) {
            Column(
                modifier = Modifier
                    .paint(
                        painter = painterResource(resource = Res.drawable.bg_launcher_gold),
                        contentScale = ContentScale.Crop
                    )
                    .safeContentPadding()
                    .verticalScroll(rememberScrollState()),
                horizontalAlignment = Alignment.CenterHorizontally,
                verticalArrangement = Arrangement.Center
            ) {
                Spacer(modifier = Modifier.height(24.dp))

                val state = rememberPagerState(pageCount = { 3 }, initialPage = 1)
                val toLogin = suspend {
                    if (state.currentPage != Route.Profile.page) {
                        state.animateScrollToPage(Route.Profile.page)
                    } else {
                        state.animateScrollToPage(Route.Quiz.page)
                    }
                }
                val toQuiz = suspend {
                    if (state.currentPage != Route.Quiz.page) {
                        state.animateScrollToPage(Route.Quiz.page)
                    }
                }
                val toSettings =  suspend {
                    if (state.currentPage != Route.Settings.page) {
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

                HorizontalPager(
                    state = state,
                    modifier = Modifier.heightIn(300.dp),
                    verticalAlignment = Alignment.CenterVertically
                ) { page ->
                    Box(contentAlignment = Alignment.Center, modifier = Modifier.fillMaxWidth()) {
                        when (page) {
                            /*0*/ Route.Settings.page -> {
                                Settings(
                                    { subject },
                                    { players },
                                    { strings },
                                    { trivia },
                                    { subject ->
                                        presenter.submit(subject)
                                    }, {
                                        presenter.translate(trivia)
                                    })
                            }
                            /*1*/ Route.Quiz.page -> {
                                Quiz(
                                    { trivia },
                                    { user },
                                    { question },
                                    { strings },
                                    { presenter.next(it)
                                    })
                            }
                            /*2*/ Route.Profile.page -> {
                                val context = runtime.getContext()
                                var failure by remember { mutableStateOf(strings.txErrorTitle) }
                                var showDialog by remember { mutableStateOf(false) }
                                if (showDialog) {
                                    Failure(failure,
                                        { strings },
                                        { showDialog = false }
                                    )
                                }
                                Profile(
                                    { user },
                                    { strings },
                                    { trivia },
                                    { presenter.login(context) { error ->
                                        failure = error
                                        showDialog = true
                                    } },
                                    { presenter.first(it)
                                    })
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
    Home(Initializer(), BackendPreview(), IntelligencePreview())
}
