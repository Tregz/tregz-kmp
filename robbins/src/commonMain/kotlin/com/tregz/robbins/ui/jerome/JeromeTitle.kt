package com.tregz.robbins.ui.jerome

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.aspectRatio
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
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
import androidx.compose.ui.draw.drawBehind
import androidx.compose.ui.draw.paint
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.platform.LocalInspectionMode
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.text.AnnotatedString
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import org.jetbrains.compose.resources.DrawableResource
import org.jetbrains.compose.resources.painterResource

// ── Section helpers ───────────────────────────────────────────────────────────

@Composable
internal fun SectionTag(n: String, label: String, mono: FontFamily) {
    Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(10.dp)) {
        Box(modifier = Modifier.size(24.dp).clip(CircleShape).border(0.5.dp, Rule2, CircleShape), contentAlignment = Alignment.Center) {
            Text(n, fontFamily = mono, color = Ink2, fontSize = 10.sp)
        }
        Text(label.uppercase(), fontFamily = mono, color = Ink3, fontSize = 11.sp, letterSpacing = 1.4.sp)
    }
}

@Composable
internal fun SectionTitle(
    text: AnnotatedString,
    geist: FontFamily,
) {
    Text(
        text,
        fontFamily = geist, color = Ink, fontSize = 36.sp, fontWeight = FontWeight.Medium,
        lineHeight = 36.sp, letterSpacing = (-1.0).sp,
        modifier = Modifier.padding(top = 14.dp, bottom = 40.dp)
    )
}

@Composable
internal fun PhotoPlaceholder(
    drawableResource: DrawableResource,
    cornerLabel: String,
    bottomLabel: String,
    aspectRatio: Float,
    mono: FontFamily,
    modifier: Modifier = Modifier
) {
    val isPreview = LocalInspectionMode.current
    Box(
        modifier = modifier.fillMaxWidth().aspectRatio(aspectRatio)
            .clip(RoundedCornerShape(24.dp))
            .background(Cream3)
            .drawBehind {
                var x = -size.height
                while (x < size.width + size.height) {
                    drawLine(Color(0xFF16140F).copy(alpha = 0.08f), Offset(x, 0f), Offset(x + size.height, size.height), strokeWidth = 1.5f)
                    x += 15f
                }
            }.then(
                if (isPreview) Modifier
                else Modifier.paint(painterResource(drawableResource), contentScale = ContentScale.FillWidth)
            )
    ) {
        Text(cornerLabel, fontFamily = mono, color = Ink3, fontSize = 10.5.sp, letterSpacing = 0.6.sp, modifier = Modifier.align(Alignment.TopEnd).padding(18.dp))
        Text(bottomLabel.uppercase(), fontFamily = mono, color = Ink2, fontSize = 11.sp, letterSpacing = 0.8.sp,
            modifier = Modifier.align(Alignment.BottomStart).padding(18.dp).background(Color(0xD9FBF9F4), RoundedCornerShape(8.dp)).padding(horizontal = 10.dp, vertical = 7.dp))
    }
}
