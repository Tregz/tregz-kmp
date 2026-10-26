package com.tregz.robbins.ui.jerome

import androidx.compose.runtime.Composable
import androidx.compose.runtime.remember
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontStyle
import androidx.compose.ui.text.font.FontWeight
import org.jetbrains.compose.resources.Font
import tregz.robbins.generated.resources.Res
import tregz.robbins.generated.resources.geist_bold
import tregz.robbins.generated.resources.geist_light
import tregz.robbins.generated.resources.geist_medium
import tregz.robbins.generated.resources.geist_regular
import tregz.robbins.generated.resources.geist_semibold
import tregz.robbins.generated.resources.geist_mono_medium
import tregz.robbins.generated.resources.geist_mono_regular
import tregz.robbins.generated.resources.instrument_serif_italic
import tregz.robbins.generated.resources.instrument_serif_regular

// The Font composables resolve a missing file to the platform fallback face on the web; the
// families are remembered so they are not rebuilt on every recomposition.
val GeistFamily: FontFamily
    @Composable get() {
        val light = Font(Res.font.geist_light, FontWeight.Light)
        val regular = Font(Res.font.geist_regular, FontWeight.Normal)
        val medium = Font(Res.font.geist_medium, FontWeight.Medium)
        val semiBold = Font(Res.font.geist_semibold, FontWeight.SemiBold)
        val bold = Font(Res.font.geist_bold, FontWeight.Bold)
        return remember(light, regular, medium, semiBold, bold) {
            FontFamily(light, regular, medium, semiBold, bold)
        }
    }

val GeistMonoFamily: FontFamily
    @Composable get() {
        val regular = Font(Res.font.geist_mono_regular, FontWeight.Normal)
        val medium = Font(Res.font.geist_mono_medium, FontWeight.Medium)
        return remember(regular, medium) { FontFamily(regular, medium) }
    }

val InstrumentSerifFamily: FontFamily
    @Composable get() {
        val regular = Font(Res.font.instrument_serif_regular, FontWeight.Normal, FontStyle.Normal)
        val italic = Font(Res.font.instrument_serif_italic, FontWeight.Normal, FontStyle.Italic)
        return remember(regular, italic) { FontFamily(regular, italic) }
    }
