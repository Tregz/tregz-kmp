package com.tregz.app.ui

import androidx.compose.runtime.*
import com.tregz.app.di.IntelligenceShared
import com.tregz.compose.di.runtime
import com.tregz.compose.ui.Home
import com.tregz.reusable.er.Initializer
import com.tregz.reusable.er.User
import com.tregz.reusable.di.console
import com.tregz.app.io.Cloud

@Composable
fun App() {
    val user = try {
        Cloud.current()
    } catch (ex: Exception) {
        console.log(Cloud::class.simpleName, "current user", ex.message)
        User(null, null, null)
    }

    Home(Initializer(user = user), Cloud, IntelligenceShared())

    val isPreview = runtime.isPreview()
    console.log("App", "init","isPreview $isPreview")
//    val provider = retain { Presenter(isPreview) }
//    val players by provider.players.collectAsState()
//    val question by provider.question.collectAsState()
//    val strings by provider.strings.collectAsState()
//    val subject by provider.subject.collectAsState()
//    val trivia by provider.trivia.collectAsState()
//    val user by provider.user.collectAsState()
//    provider.reauth(platform.getContext())
//
//    MaterialTheme(colorScheme = MaterialTheme.colorScheme.copy(
//        primaryContainer = Color(0xFFECECEC),
//        onSurfaceVariant = Color(0xFF916A17),
//        onPrimaryContainer = Color(0xFF492D0B),
//        primary = Color(0xFF214463)
//    )) {
//        Surface(color = MaterialTheme.colorScheme.primaryContainer,
//            modifier = Modifier.fillMaxSize()
//        ) {
//            Column(
//                modifier = Modifier
//                    .paint(
//                        painter = painterResource(resource = Res.drawable.bg_launcher_gold),
//                        contentScale = ContentScale.Crop
//                    )
//                    .safeContentPadding()
//                    .verticalScroll(rememberScrollState()),
//                horizontalAlignment = Alignment.CenterHorizontally,
//                verticalArrangement = Arrangement.Center
//            ) {
//                Spacer(modifier = Modifier.height(24.dp))
//
//                val state = rememberPagerState(pageCount = { 3 }, initialPage = 1)
//                val toLogin = suspend {
//                    if (state.currentPage != Route.Profile.page) {
//                        state.animateScrollToPage(Route.Profile.page)
//                    } else {
//                        state.animateScrollToPage(Route.Quiz.page)
//                    }
//                }
//                val toQuiz = suspend {
//                    if (state.currentPage != Route.Quiz.page) {
//                        state.animateScrollToPage(Route.Quiz.page)
//                    }
//                }
//                val toSettings =  suspend {
//                    if (state.currentPage != Route.Settings.page) {
//                        state.animateScrollToPage(Route.Settings.page)
//                        provider.update()
//                    } else {
//                        state.animateScrollToPage(Route.Quiz.page)
//                    }
//                }
//                Toolbar(
//                    { subject },
//                    { user },
//                    { strings },
//                    toLogin,
//                    toQuiz,
//                    toSettings)
//
//                Spacer(modifier = Modifier.height(4.dp))
//
//                HorizontalPager(
//                    state = state,
//                    modifier = Modifier.heightIn(300.dp),
//                    verticalAlignment = Alignment.CenterVertically
//                ) { page ->
//                    Box(contentAlignment = Alignment.Center, modifier = Modifier.fillMaxWidth()) {
//                        when (page) {
//                            /*0*/ Route.Settings.page -> {
//                                Settings(
//                                    { subject },
//                                    { players },
//                                    { strings },
//                                    { trivia },
//                                    { subject ->
//                                        provider.submit(subject)
//                                    }, {
//                                        provider.translate(trivia)
//                                    })
//                            }
//                            /*1*/ Route.Quiz.page -> {
//                                Quiz(
//                                    { trivia },
//                                    { user },
//                                    { question },
//                                    { strings },
//                                    { provider.next(it)
//                                    })
//                            }
//                            /*2*/ Route.Profile.page -> {
//                                val context = platform.getContext()
//                                Profile({ user },
//                                    { strings },
//                                    { trivia },
//                                    { provider.login(context) },
//                                    { provider.first(it) })
//                            }
//                        }
//                    }
//                }
//            }
//        }
//    }
}