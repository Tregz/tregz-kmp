package com.tregz.robbins.ui.jerome

import androidx.compose.animation.core.LinearEasing
import androidx.compose.animation.core.RepeatMode
import androidx.compose.animation.core.animateFloat
import androidx.compose.animation.core.infiniteRepeatable
import androidx.compose.animation.core.rememberInfiniteTransition
import androidx.compose.animation.core.tween
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.IntrinsicSize
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.drawBehind
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.AnnotatedString
import androidx.compose.ui.text.SpanStyle
import androidx.compose.ui.text.buildAnnotatedString
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextDecoration
import androidx.compose.ui.text.withStyle
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.tregz.design.motion.isReducedMotion
import kotlinx.coroutines.delay

// ── Hero ─────────────────────────────────────────────────────────────────────

@Composable
internal fun JeromeHero(
    geist: FontFamily,
    mono: FontFamily,
    serif: FontFamily,
    onNavigate: (Section) -> Unit = {},
) {
    val reducedMotion = isReducedMotion()
    val infiniteTransition = rememberInfiniteTransition(label = "pulse")
    val animatedPulse by infiniteTransition.animateFloat(
        initialValue = 0f, targetValue = 1f,
        animationSpec = infiniteRepeatable(tween(2200, easing = LinearEasing), RepeatMode.Restart),
        label = "pulse"
    )
    val pulse = if (reducedMotion) 0f else animatedPulse

    BoxWithConstraints(modifier = Modifier.fillMaxWidth()) {
        val isWide = maxWidth > 760.dp
        if (isWide) {
            Column(modifier = Modifier.fillMaxWidth().padding(horizontal = 24.dp)) {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.spacedBy(64.dp),
                    verticalAlignment = Alignment.Bottom
                ) {
                    Column(modifier = Modifier.weight(1.15f).padding(top = 40.dp)) {
                        HeroEyebrow(pulse, mono)
                        HeroHeadline(geist, serif)
                        HeroLede(geist)
                        HeroActions(geist, onNavigate)
                        Spacer(Modifier.height(40.dp))
                    }
                    Box(modifier = Modifier.weight(0.85f), contentAlignment = Alignment.BottomEnd) {
                        DeviceSection(geist, mono, serif)
                    }
                }
                HeroStats(geist, mono, serif)
                Spacer(Modifier.height(40.dp))
            }
        } else {
            Column(modifier = Modifier.fillMaxWidth()) {
                Column(modifier = Modifier.padding(horizontal = 24.dp)) {
                    Spacer(Modifier.height(40.dp))
                    HeroEyebrow(pulse, mono)
                    HeroHeadline(geist, serif)
                    HeroLede(geist)
                    HeroActions(geist, onNavigate)
                    Spacer(Modifier.height(32.dp))
                }
                DeviceSection(geist, mono, serif)
                Column(modifier = Modifier.padding(horizontal = 24.dp)) {
                    HeroStats(geist, mono, serif)
                    Spacer(Modifier.height(40.dp))
                }
            }
        }
    }
}

@Composable
private fun HeroEyebrow(pulse: Float, mono: FontFamily) {
    Row(
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.spacedBy(10.dp),
        modifier = Modifier.padding(bottom = 28.dp)
    ) {
        Box(contentAlignment = Alignment.Center, modifier = Modifier.size(20.dp)) {
            Box(modifier = Modifier.size((7f + pulse * 14f).dp).clip(CircleShape).background(Accent.copy(alpha = (1f - pulse) * 0.5f)))
            Box(modifier = Modifier.size(7.dp).clip(CircleShape).background(Accent))
        }
        Text("Indisponible pour projets", fontFamily = mono, color = Ink3, fontSize = 11.sp, letterSpacing = 0.5.sp)
        Box(modifier = Modifier.width(32.dp).height(1.dp).background(Rule2))
    }
}

@Composable
private fun HeroHeadline(
    geist: FontFamily,
    serif: FontFamily,
) {
    Text(
        buildAnnotatedString {
            withStyle(SpanStyle(fontFamily = geist, fontWeight = FontWeight.Medium, color = Ink)) { append("Développeur mobile, ") }
            withStyle(SpanStyle(fontFamily = serif, color = Accent, fontStyle = FontStyle.Italic, fontWeight = FontWeight.Normal)) { append("spécialisé") }
            withStyle(SpanStyle(fontFamily = geist, fontWeight = FontWeight.Medium, color = Ink)) { append(" en applications natives ") }
            withStyle(SpanStyle(fontFamily = geist, fontWeight = FontWeight.Medium, color = Ink, textDecoration = TextDecoration.Underline)) { append("iOS") }
            withStyle(SpanStyle(fontFamily = geist, fontWeight = FontWeight.Medium, color = Ink)) { append(" & ") }
            withStyle(SpanStyle(fontFamily = geist, fontWeight = FontWeight.Medium, color = Ink, textDecoration = TextDecoration.Underline)) { append("Android") }
            withStyle(SpanStyle(fontFamily = geist, fontWeight = FontWeight.Medium, color = Ink)) { append(".") }
        },
        fontSize = 36.sp, lineHeight = 38.sp, letterSpacing = (-1.0).sp,
        modifier = Modifier.padding(bottom = 20.dp)
    )
}

@Composable
private fun HeroLede(geist: FontFamily) {
    Text(
        "Très actif, je cumule des réalisations qui m'ont permis d'acquérir des compétences variées en conception d'interfaces et en programmation.",
        fontFamily = geist, color = Ink2, fontSize = 17.sp, lineHeight = 28.sp,
        modifier = Modifier.padding(bottom = 28.dp)
    )
}

@Composable
private fun HeroActions(geist: FontFamily, onNavigate: (Section) -> Unit) {
    Row(horizontalArrangement = Arrangement.spacedBy(12.dp)) {
        CtaButton("En savoir plus →", geist) { onNavigate(Section.About) }
        GhostButton("Voir le portfolio", geist, onClick = { onNavigate(Section.Portfolio) })
    }
}

@Composable
private fun HeroStats(
    geist: FontFamily,
    mono: FontFamily,
    serif: FontFamily,
) {
    Box(modifier = Modifier.fillMaxWidth().height(0.5.dp).background(Rule))
    Row(modifier = Modifier.fillMaxWidth().height(IntrinsicSize.Min)) {
        StatCell("ANNÉES EN MOBILE", buildAnnotatedString {
            withStyle(SpanStyle(fontFamily = geist, fontWeight = FontWeight.Medium, color = Ink, fontSize = 30.sp)) { append("10") }
            withStyle(SpanStyle(fontFamily = serif, color = Accent, fontStyle = FontStyle.Italic, fontWeight = FontWeight.Normal, fontSize = 30.sp)) { append("+") }
        }, "Android & iOS natif", mono, Modifier.weight(1f))
        Box(modifier = Modifier.width(0.5.dp).fillMaxHeight().background(Rule))
        StatCell("LANGAGES", buildAnnotatedString {
            withStyle(SpanStyle(fontFamily = geist, fontWeight = FontWeight.Medium, color = Ink, fontSize = 30.sp)) { append("10") }
            withStyle(SpanStyle(fontFamily = serif, color = Accent, fontStyle = FontStyle.Italic, fontWeight = FontWeight.Normal, fontSize = 30.sp)) { append("+") }
        }, "Kotlin, Swift…", mono, Modifier.weight(1f).padding(start = 16.dp))
    }
    Box(modifier = Modifier.fillMaxWidth().height(0.5.dp).background(Rule))
    Row(modifier = Modifier.fillMaxWidth().height(IntrinsicSize.Min)) {
        StatCell("PLATEFORMES", buildAnnotatedString {
            withStyle(SpanStyle(fontFamily = geist, fontWeight = FontWeight.Medium, color = Ink, fontSize = 22.sp)) { append("iOS · Android") }
        }, "+ Web", mono, Modifier.weight(1f))
        Box(modifier = Modifier.width(0.5.dp).fillMaxHeight().background(Rule))
        StatCell("BASÉ À", buildAnnotatedString {
            withStyle(SpanStyle(fontFamily = geist, fontWeight = FontWeight.Medium, color = Ink, fontSize = 26.sp)) { append("Québec, ") }
            withStyle(SpanStyle(fontFamily = serif, color = Accent, fontStyle = FontStyle.Italic, fontWeight = FontWeight.Normal, fontSize = 26.sp)) { append("CA") }
        }, "Disponible à distance", mono, Modifier.weight(1f).padding(start = 16.dp))
    }
    Box(modifier = Modifier.fillMaxWidth().height(0.5.dp).background(Rule))
}

@Composable
private fun StatCell(
    label: String, value: AnnotatedString, sub: String,
    mono: FontFamily,
    modifier: Modifier = Modifier,
) {
    Column(modifier = modifier.padding(end = 12.dp, top = 20.dp, bottom = 20.dp)) {
        Text(label, fontFamily = mono, color = Ink3, fontSize = 10.5.sp, letterSpacing = 1.2.sp, lineHeight = 14.sp)
        Spacer(Modifier.height(14.dp))
        Text(value, lineHeight = 30.sp, letterSpacing = (-0.5).sp)
        Spacer(Modifier.height(8.dp))
        Text(sub, color = Ink3, fontSize = 12.5.sp)
    }
}

// ── Button helpers ────────────────────────────────────────────────────────────

@Composable
private fun CtaButton(text: String, geist: FontFamily, onClick: () -> Unit = {}) {
    Button(
        onClick = onClick, shape = CircleShape,
        colors = ButtonDefaults.buttonColors(containerColor = Ink, contentColor = Cream),
        contentPadding = PaddingValues(horizontal = 20.dp, vertical = 10.dp)
    ) {
        Text(text, fontFamily = geist, fontSize = 13.5.sp, fontWeight = FontWeight.Medium, letterSpacing = (-0.2).sp)
    }
}

@Composable
private fun GhostButton(
    text: String,
    geist: FontFamily,
    darkBg: Boolean = false,
    onClick: () -> Unit = {},
) {
    val borderColor = if (darkBg) Cream.copy(alpha = 0.25f) else Rule2
    val textColor   = if (darkBg) Cream else Ink
    Row(
        modifier = Modifier
            .clip(CircleShape)
            .border(0.75.dp, borderColor, CircleShape)
            .clickable(role = Role.Button, onClick = onClick)
            .padding(horizontal = 18.dp, vertical = 10.dp),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.spacedBy(10.dp)
    ) {
        Box(modifier = Modifier.size(7.dp).clip(CircleShape).background(Accent))
        Text(text, fontFamily = geist, color = textColor, fontSize = 13.5.sp, fontWeight = FontWeight.Medium)
    }
}

// ── Marquee ───────────────────────────────────────────────────────────────────

@Composable
internal fun JeromeMarquee(serif: FontFamily) {
    val items = listOf(
        "Kotlin" to false, "Swift" to true, "Compose" to false, "Firebase" to true, "Claude" to false, "Gemini" to true
    )
    val seq = items + items
    val scrollState = rememberScrollState()
    val reducedMotion = isReducedMotion()

    LaunchedEffect(reducedMotion) {
        if (reducedMotion) return@LaunchedEffect
        while (true) {
            while (scrollState.maxValue == 0) delay(50)
            val half = scrollState.maxValue / 2
            if (half > 0) scrollState.animateScrollTo(half, animationSpec = tween(38000, easing = LinearEasing))
            scrollState.scrollTo(0)
        }
    }

    Box(
        modifier = Modifier.fillMaxWidth()
            .drawBehind {
                drawLine(Rule, Offset(0f, 0f), Offset(size.width, 0f), 0.5f)
                drawLine(Rule, Offset(0f, size.height), Offset(size.width, size.height), 0.5f)
            }
            .background(Cream2)
            .padding(vertical = 20.dp)
    ) {
        Row(modifier = Modifier.horizontalScroll(scrollState, enabled = false), verticalAlignment = Alignment.CenterVertically) {
            Spacer(Modifier.width(24.dp))
            seq.forEach { (name, isEm) ->
                Text(
                    name,
                    fontFamily = serif,
                    color = if (isEm) Accent else Ink,
                    fontSize = 24.sp,
                    fontStyle = if (isEm) FontStyle.Italic else FontStyle.Normal
                )
                Spacer(Modifier.width(48.dp))
                Box(modifier = Modifier.size(6.dp).clip(CircleShape).background(Ink3))
                Spacer(Modifier.width(48.dp))
            }
        }
    }
}
