package com.tregz.compose.ai

import kotlinx.serialization.Serializable

@Serializable
data class Localized(val inquiry: String, val options: List<String>)