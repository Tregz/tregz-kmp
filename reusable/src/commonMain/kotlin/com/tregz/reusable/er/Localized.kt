package com.tregz.reusable.er

import kotlinx.serialization.Serializable

@Serializable
data class Localized(val inquiry: String, val options: List<String>)
