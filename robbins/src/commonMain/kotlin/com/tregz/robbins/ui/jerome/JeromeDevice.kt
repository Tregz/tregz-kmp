package com.tregz.robbins.ui.jerome

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.offset
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.rotate
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.SpanStyle
import androidx.compose.ui.text.buildAnnotatedString
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.withStyle
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

// ── Device section — phone mockup + floating chips ────────────────────────────

@Composable
internal fun DeviceSection(
    geist: FontFamily,
    mono: FontFamily,
    serif: FontFamily,
) {
    Box(
        modifier = Modifier.fillMaxWidth().padding(horizontal = 12.dp, vertical = 24.dp),
        contentAlignment = Alignment.TopEnd
    ) {
        // Device + chips container — right-aligned
        Box(modifier = Modifier.align(Alignment.TopEnd)) {
            // Phone
            PhoneMockup(
                geist = geist, mono = mono, serif = serif,
                modifier = Modifier.padding(top = 36.dp, end = 12.dp).rotate(-3f)
            )
            // c1 chip: top right — same tilt as phone
            TechChip("Kotlin · Android", Color(0xFF7F52FF), geist,
                modifier = Modifier.align(Alignment.TopEnd).offset(x = (-12).dp, y = 4.dp).rotate(-3f))
            // c2 chip: right side — slight counter-tilt
            TechChip("Swift · iOS", Color(0xFFF05138), geist,
                modifier = Modifier.align(Alignment.CenterEnd).offset(y = 30.dp).rotate(3f))
            // c3 chip: lower left — same tilt as phone
            TechChip("Compose · Multiplatform", Accent, geist,
                modifier = Modifier.align(Alignment.BottomStart).offset(x = 4.dp, y = (-72).dp).rotate(-3f))
        }
    }
}

@Composable
private fun TechChip(
    text: String,
    swatchColor: Color,
    geist: FontFamily,
    modifier: Modifier = Modifier,
) {
    Row(
        modifier = modifier
            .clip(CircleShape)
            .background(Paper)
            .border(0.5.dp, Rule, CircleShape)
            .padding(horizontal = 14.dp, vertical = 9.dp),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.spacedBy(9.dp)
    ) {
        Box(modifier = Modifier.size(9.dp).clip(CircleShape).background(swatchColor))
        Text(text, fontFamily = geist, color = Ink, fontSize = 13.sp, fontWeight = FontWeight.Medium)
    }
}

@Composable
private fun PhoneMockup(
    geist: FontFamily,
    mono: FontFamily,
    serif: FontFamily,
    modifier: Modifier = Modifier,
) {
    Box(
        modifier = modifier
            .width(220.dp)
            .height(448.dp)
            .clip(RoundedCornerShape(37.dp))
            .background(brush = Brush.verticalGradient(colors = listOf(Color(0xFF1C1A16), Color(0xFF0B0A08))))
            .padding(8.dp)
    ) {
        // Screen
        Box(
            modifier = Modifier
                .fillMaxSize()
                .clip(RoundedCornerShape(30.dp))
                .background(brush = Brush.linearGradient(
                    colors = listOf(Color(0xFFFAF6EE), Color(0xFFF0EAD9)),
                    start = Offset(0f, 0f), end = Offset(300f, 700f)
                ))
        ) {
            Column {
                // Status bar
                Row(
                    modifier = Modifier.fillMaxWidth().height(47.dp).padding(top = 16.dp, start = 22.dp, end = 22.dp),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Text("9:41", fontFamily = mono, color = Ink, fontSize = 10.sp)
                    Row(verticalAlignment = Alignment.Bottom, horizontalArrangement = Arrangement.spacedBy(2.dp)) {
                        listOf(4, 6, 8, 10).forEach { h ->
                            Box(modifier = Modifier.width(3.dp).height(h.dp).background(Ink, RoundedCornerShape(1.dp)))
                        }
                    }
                }

                // App content
                Column(modifier = Modifier.padding(horizontal = 16.dp, vertical = 10.dp)) {
                    Text("PROFILE · V2.4", fontFamily = mono, color = Ink3, fontSize = 9.sp, letterSpacing = 1.sp)

                    // App headline with serif italic accent
                    Text(
                        buildAnnotatedString {
                            append("Salut, ")
                            append(" ici ")
                            withStyle(SpanStyle(fontFamily = serif, color = Accent, fontStyle = FontStyle.Italic)) { append("Jerome") }

                            append(".")
                        },
                        fontFamily = serif, fontSize = 22.sp, lineHeight = 24.sp, letterSpacing = (-0.5).sp,
                        modifier = Modifier.padding(top = 6.dp, bottom = 12.dp)
                    )

                    // Skill bars card
                    Column(
                        modifier = Modifier
                            .fillMaxWidth()
                            .clip(RoundedCornerShape(14.dp))
                            .background(Color.White.copy(alpha = 0.65f))
                            .border(0.5.dp, Color(0xFF16140F).copy(alpha = 0.08f), RoundedCornerShape(14.dp))
                            .padding(11.dp)
                    ) {
                        AppSkillRow("K", Color(0xFF7F52FF), "Kotlin", 0.92f, geist, mono)
                        Box(modifier = Modifier.fillMaxWidth().height(0.5.dp).background(Color(0xFF16140F).copy(alpha = 0.06f)))
                        AppSkillRow("S", Color(0xFFF05138), "Swift", 0.88f, geist, mono)
                        Box(modifier = Modifier.fillMaxWidth().height(0.5.dp).background(Color(0xFF16140F).copy(alpha = 0.06f)))
                        AppSkillRow("J", Color(0xFF007396), "Firebase", 0.80f, geist, mono)
                        Box(modifier = Modifier.fillMaxWidth().height(0.5.dp).background(Color(0xFF16140F).copy(alpha = 0.06f)))
                        AppSkillRow("P", Color(0xFF3776AB), "Compose", 0.70f, geist, mono)
                    }

                    // CTA button
                    Box(
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(top = 11.dp)
                            .clip(CircleShape)
                            .background(Ink)
                            .padding(vertical = 10.dp),
                        contentAlignment = Alignment.Center
                    ) {
                        Text("Écrivez-moi →", fontFamily = geist, color = Cream, fontSize = 11.sp, fontWeight = FontWeight.Medium)
                    }
                }
            }
        }

        // Dynamic Island — rendered last to appear on top
        Box(
            modifier = Modifier
                .align(Alignment.TopCenter)
                .padding(top = 15.dp)
                .width(75.dp)
                .height(21.dp)
                .clip(RoundedCornerShape(10.dp))
                .background(Color.Black)
        )
    }
}

@Composable
private fun AppSkillRow(
    ico: String,
    color: Color,
    name: String,
    progress: Float,
    geist: FontFamily,
    mono: FontFamily,
) {
    Row(
        modifier = Modifier.fillMaxWidth().padding(vertical = 9.dp),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.SpaceBetween
    ) {
        Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            Box(modifier = Modifier.size(24.dp).clip(RoundedCornerShape(7.dp)).background(color), contentAlignment = Alignment.Center) {
                Text(ico, fontFamily = mono, color = Color.White, fontSize = 9.sp, fontWeight = FontWeight.Bold)
            }
            Text(name, fontFamily = geist, color = Ink, fontSize = 11.sp, fontWeight = FontWeight.Medium)
        }
        Box(modifier = Modifier.width(48.dp).height(6.dp).clip(CircleShape).background(Color(0xFF16140F).copy(alpha = 0.06f))) {
            Box(modifier = Modifier.fillMaxHeight().fillMaxWidth(progress).clip(CircleShape).background(Accent))
        }
    }
}
