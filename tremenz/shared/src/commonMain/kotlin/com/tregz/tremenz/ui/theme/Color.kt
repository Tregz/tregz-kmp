package com.tregz.tremenz.ui.theme

import androidx.compose.ui.graphics.Color

/** Brand orange — high-contrast accent shared across Android and Web. */
val TremenzOrange = Color(0xFFA23F00)
val TremenzOrangeBright = Color(0xFFFF8A50)
val TremenzOrangeContainerDark = Color(0xFF792F00)
val TremenzOrangeContainerLight = Color(0xFFFFDBCF)

@Deprecated("Replaced by TremenzOrange", ReplaceWith("TremenzOrange"))
val TremenzRed = TremenzOrange
@Deprecated("Replaced by TremenzOrangeBright", ReplaceWith("TremenzOrangeBright"))
val TremenzRedBright = TremenzOrangeBright

/** Deep wine maroon sampled from photo shadows and shirt. */
val TremenzMaroonWine = Color(0xFF540A16)

/** Rich crimson maroon matching the original Android seed palette and stage light beams (Tone 20). */
val TremenzMaroonCrimson = Color(0xFF680000)
val TremenzCrimsonContainerDark = Color(0xFF930000) // Tone 30

/** Material 3 Coral Rose (Tone 80) — harmonious foreground on crimson maroon. */
val TremenzCoralBright = Color(0xFFFFB4A5)
val TremenzCoralContainerLight = Color(0xFFFFDAD2) // Tone 90

/** Stage light amber/gold accent sampled from the DJ photo highlights (Tone 80). */
val TremenzStageGold = Color(0xFFDEC48C)
val TremenzStageGoldDark = Color(0xFF3D2E04)

val TremenzMaroon = TremenzMaroonCrimson

/** Darkest surface, sitting behind the scrolling content. */
val TremenzBlack = Color(0xFF0B080A)

/** Chrome surface: the navigation bar and the sheets. */
val TremenzCharcoal = Color(0xFF1E171B)

/** Raised surface used by the collapsible section headers. */
val TremenzPlum = Color(0xFF231A20)

/** Card surface behind a media row. */
val TremenzCard = Color(0xFF191418)

val TremenzOnSurface = Color(0xFFFFFFFF)
val TremenzOnSurfaceVariant = Color(0xFFCCCCCC)
val TremenzOutline = Color(0xFF888888)
