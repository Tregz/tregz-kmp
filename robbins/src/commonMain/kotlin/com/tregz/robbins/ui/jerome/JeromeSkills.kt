package com.tregz.robbins.ui.jerome

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ExperimentalLayoutApi
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.offset
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.clipToBounds
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.luminance
import androidx.compose.ui.text.SpanStyle
import androidx.compose.ui.text.buildAnnotatedString
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.withStyle
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import tregz.robbins.generated.resources.Res
import tregz.robbins.generated.resources.banana1

// ── Skills ────────────────────────────────────────────────────────────────────

@Composable
internal fun JeromeSkills(
    geist: FontFamily,
    mono: FontFamily,
    serif: FontFamily,
) {
    Box(modifier = Modifier.fillMaxWidth().height(0.5.dp).background(Rule))
    Column(modifier = Modifier.fillMaxWidth().padding(horizontal = 24.dp, vertical = 56.dp)) {
        JeromeTitle("02", "Compétences", mono)
        SectionTitle(buildAnnotatedString {
            withStyle(SpanStyle(fontFamily = geist, color = Ink)) { append("Trois pratiques, ") }
            withStyle(SpanStyle(fontFamily = serif, color = Accent, fontStyle = FontStyle.Italic, fontWeight = FontWeight.Normal)) { append("un seul") }
            withStyle(SpanStyle(fontFamily = geist, color = Ink)) { append(" artisan.") }
        }, geist)

        BoxWithConstraints {
            val cards: List<@Composable (Modifier) -> Unit> = listOf(
                { m -> SkillCard("SK · 01", "Développement web",
                    "Sites Internet adaptatifs, propres et performants, pensés pour le mobile.",
                    listOf("HTML", "CSS", "JavaScript", "Python", "Firebase"), "w", geist, mono, serif, m) },
                { m -> SkillCard("SK · 02", "Développement natif",
                    "Applications mobiles en langage natif, pour la performance et perceptibilité.",
                    listOf("Kotlin", "Swift"), "n", geist, mono, serif, m) },
                { m -> SkillCard("SK · 03", "Révision de code",
                    "Mise à jour, optimisation et débogage, pour des bases de code qui vieillissent bien.",
                    listOf("Code review", "Refactor", "Tests"), "r", geist, mono, serif, m) }
            )
            if (maxWidth >= WIDE_SECTION) {
                Row(horizontalArrangement = Arrangement.spacedBy(16.dp), verticalAlignment = Alignment.Top) {
                    cards.forEach { card -> card(Modifier.weight(1f)) }
                }
            } else {
                Column(verticalArrangement = Arrangement.spacedBy(16.dp)) {
                    cards.forEach { card -> card(Modifier) }
                }
            }
        }
    }
}

@OptIn(ExperimentalLayoutApi::class)
@Composable
private fun SkillCard(
    number: String, title: String, desc: String, tags: List<String>, bg: String,
    geist: FontFamily,
    mono: FontFamily,
    serif: FontFamily,
    modifier: Modifier = Modifier,
) {
    Box(modifier = modifier.fillMaxWidth().clip(RoundedCornerShape(22.dp)).border(0.5.dp, Rule, RoundedCornerShape(22.dp)).background(Paper)) {
        // Decorative glyph: matchParentSize keeps it from inflating the card at large font scales.
        Box(modifier = Modifier.matchParentSize().clipToBounds()) {
            Text(
                bg,
                fontFamily = serif, color = Ink.copy(alpha = 0.04f), fontSize = 200.sp,
                fontStyle = FontStyle.Italic, lineHeight = 180.sp,
                modifier = Modifier.align(Alignment.BottomEnd).offset(x = 12.dp, y = 28.dp)
            )
        }
        Column(modifier = Modifier.padding(28.dp)) {
            Row(modifier = Modifier.fillMaxWidth().padding(bottom = 48.dp), horizontalArrangement = Arrangement.SpaceBetween, verticalAlignment = Alignment.CenterVertically) {
                Text(number, fontFamily = mono, color = Ink3, fontSize = 12.sp, letterSpacing = 1.2.sp)
                Box(modifier = Modifier.size(8.dp).clip(CircleShape).background(Accent.copy(alpha = 0.85f)))
            }
            Text(title, fontFamily = geist, color = Ink, fontSize = 20.sp, fontWeight = FontWeight.Medium, letterSpacing = (-0.3).sp, lineHeight = 24.sp, modifier = Modifier.padding(bottom = 12.dp))
            Text(desc, fontFamily = geist, color = Ink3, fontSize = 14.5.sp, lineHeight = 23.sp, modifier = Modifier.padding(bottom = 24.dp))
            FlowRow(horizontalArrangement = Arrangement.spacedBy(6.dp), verticalArrangement = Arrangement.spacedBy(6.dp)) {
                tags.forEach { tag ->
                    Text(tag, fontFamily = mono, color = Ink2, fontSize = 12.sp,
                        modifier = Modifier.clip(RoundedCornerShape(6.dp)).background(Rule).padding(horizontal = 10.dp, vertical = 5.dp))
                }
            }
        }
    }
}

// ── Expertise ─────────────────────────────────────────────────────────────────

private data class Tech(val ico: String, val name: String, val cat: String, val color: Color, val years: String)

private val TechStack = listOf(
    Tech("Kt", "Kotlin",          "Android natif",      Color(0xFF7F52FF), "2018 →"),
    Tech("Sw", "Swift",           "iOS natif",          Color(0xFFF05138), "2019 →"),
    Tech("Jv", "Java",            "Android natif",      Color(0xFF007396), "2015 →"),
    Tech("Py", "Python",          "Nuage",              Color(0xFF3776AB), "2017 →"),
    Tech("Js", "JavaScript",      "Web",                Color(0xFFF7DF1E), "2014 →"),
    Tech("Xa", "Xamarin",         "Multi-platforme",    Color(0xFF61DAFB), "2021 →"),
    Tech("Cm", "Compose",         "Multi-platforme",    Color(0xFF02569B), "2026 →"),
    Tech("Fb", "Firebase",        "Nuage",              Color(0xFFFFCA28), "2018 →"),
)

@Composable
internal fun JeromeExpertise(
    geist: FontFamily,
    mono: FontFamily,
    serif: FontFamily,
) {
    Box(modifier = Modifier.fillMaxWidth().height(0.5.dp).background(Rule))
    Column(modifier = Modifier.fillMaxWidth().padding(horizontal = 24.dp, vertical = 56.dp)) {
        JeromeTitle("03", "Expérience & expertise", mono)
        SectionTitle(buildAnnotatedString {
            withStyle(SpanStyle(fontFamily = geist, color = Ink)) { append("Une ") }
            withStyle(SpanStyle(fontFamily = serif, color = Accent, fontStyle = FontStyle.Italic, fontWeight = FontWeight.Normal)) { append("pile") }
            withStyle(SpanStyle(fontFamily = geist, color = Ink)) { append(" taillée pour le mobile.") }
        }, geist)

        PhotoPlaceholder(Res.drawable.banana1, "img · 5:4", "Appareils — banc d'essai mobile", 5f / 4f, mono, modifier = Modifier.padding(bottom = 24.dp))

        Text("Pour les téléphones et tablettes, je code des applications en langage natif : Kotlin pour Android et Swift pour iOS.",
            fontFamily = geist, color = Ink2, fontSize = 17.sp, lineHeight = 28.sp, modifier = Modifier.padding(bottom = 14.dp))
        Text("Je suis également spécialisé en développement multiplateforme, en Compose.",
            fontFamily = geist, color = Ink2, fontSize = 17.sp, lineHeight = 28.sp, modifier = Modifier.padding(bottom = 32.dp))

        Box(modifier = Modifier.fillMaxWidth().height(0.5.dp).background(Rule))
        TechStack.forEach { tech ->
            TechRow(tech, geist, mono)
            Box(modifier = Modifier.fillMaxWidth().height(0.5.dp).background(Rule))
        }
    }
}

@Composable
private fun TechRow(tech: Tech, geist: FontFamily, mono: FontFamily) {
    Row(modifier = Modifier.fillMaxWidth().padding(vertical = 18.dp).padding(start = 4.dp), verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(16.dp)) {
        Box(modifier = Modifier.size(36.dp).clip(RoundedCornerShape(10.dp)).background(tech.color), contentAlignment = Alignment.Center) {
            Text(tech.ico, fontFamily = mono, color = if (tech.color.luminance() > 0.4f) Ink else Color.White, fontSize = 12.sp, fontWeight = FontWeight.SemiBold)
        }
        Text(tech.name, fontFamily = geist, color = Ink, fontSize = 16.sp, fontWeight = FontWeight.Medium, letterSpacing = (-0.1).sp, modifier = Modifier.weight(1f))
        Text(tech.cat.uppercase(), fontFamily = mono, color = Ink3, fontSize = 12.sp, letterSpacing = 0.6.sp)
        Text(tech.years, fontFamily = mono, color = Ink2, fontSize = 12.sp)
    }
}
