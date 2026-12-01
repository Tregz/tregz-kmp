package com.tregz.tremenz.ui.display

import androidx.compose.runtime.Composable

/** Returns a platform toast presenter; no-op on targets without a native toast. */
@Composable
expect fun rememberToast(): (String) -> Unit
