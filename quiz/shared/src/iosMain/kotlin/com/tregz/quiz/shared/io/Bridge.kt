package com.tregz.quiz.shared.io

import com.tregz.quiz.shared.di.Google
import com.tregz.quiz.compose.io.model.User
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow

object Bridge {
    var google: Google? = null

    private var _user = MutableStateFlow(User(null, null, null))
    var user: StateFlow<User> = _user.asStateFlow()

    fun setUser(user: User) {
        _user.value = user
    }
}