package com.tregz.robbins.ui.jerome

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.Text
import androidx.compose.material3.minimumInteractiveComponentSize
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.platform.LocalUriHandler
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

// ── Nav bar ───────────────────────────────────────────────────────────────────

@Composable
internal fun JeromeNav(
    onBack: () -> Unit,
    geist: FontFamily,
    mono: FontFamily,
    serif: FontFamily,
    onNavigate: (Section) -> Unit = {},
) {
    BoxWithConstraints {
        // Scale the breakpoint with the font so large text switches to the compact bar sooner.
        val isWide = maxWidth > 600.dp * LocalDensity.current.fontScale.coerceAtLeast(1f)
        Column(modifier = Modifier.fillMaxWidth()) {
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .heightIn(min = 65.dp)
                    .background(Cream.copy(alpha = 0.90f))
                    .padding(horizontal = 20.dp),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.SpaceBetween
            ) {
                // Left: back button + divider + brand
                Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(12.dp)) {
                    // Back button — always visible
                    Row(
                        modifier = Modifier
                            .clip(RoundedCornerShape(999.dp))
                            .border(0.75.dp, Rule2, RoundedCornerShape(999.dp))
                            .clickable(onClick = onBack)
                            .minimumInteractiveComponentSize()
                            .padding(horizontal = 14.dp, vertical = 8.dp),
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.spacedBy(6.dp)
                    ) {
                        Text("←", fontFamily = geist, color = Ink2, fontSize = 14.sp, fontWeight = FontWeight.Medium)
                        Text("Retour", fontFamily = geist, color = Ink2, fontSize = 13.sp, fontWeight = FontWeight.Medium, letterSpacing = (-0.1).sp)
                    }
                    Box(modifier = Modifier.width(0.5.dp).height(28.dp).background(Rule2))
                    // Brand mark
                    Box(modifier = Modifier.size(36.dp).clip(RoundedCornerShape(10.dp)).background(Ink)) {
                        Box(modifier = Modifier.align(Alignment.BottomCenter).fillMaxWidth().height(5.dp).background(Accent))
                        Text(
                            "J",
                            fontFamily = serif, color = Cream, fontSize = 22.sp,
                            fontStyle = FontStyle.Italic,
                            modifier = Modifier.align(Alignment.Center).padding(bottom = 3.dp)
                        )
                    }
                    if (isWide) {
                        Column {
                            Text("Jerome Robbins", fontFamily = geist, color = Ink, fontSize = 14.sp, fontWeight = FontWeight.SemiBold, letterSpacing = (-0.2).sp, lineHeight = 17.sp)
                            Text("DÉVELOPPEUR MOBILE", fontFamily = mono, color = Ink3, fontSize = 12.sp, letterSpacing = 1.2.sp, lineHeight = 13.sp)
                        }
                    }
                }

                // Nav links + CTA
                val uriHandler = LocalUriHandler.current
                if (isWide) {
                    Row(horizontalArrangement = Arrangement.spacedBy(4.dp), verticalAlignment = Alignment.CenterVertically) {
                        val links = listOf(
                            "Accueil" to Section.Home,
                            "À propos" to Section.About,
                            "Portfolio" to Section.Portfolio
                        )
                        links.forEach { (label, section) ->
                            Text(
                                label,
                                fontFamily = geist, color = Ink2, fontSize = 14.sp,
                                letterSpacing = (-0.1).sp,
                                modifier = Modifier
                                    .clip(RoundedCornerShape(999.dp))
                                    .border(0.5.dp, Rule2, RoundedCornerShape(999.dp))
                                    .clickable { onNavigate(section) }
                                    .minimumInteractiveComponentSize()
                                    .padding(horizontal = 14.dp, vertical = 8.dp)
                            )
                        }
                        Text(
                            "CV ↗",
                            fontFamily = geist, color = Ink, fontSize = 14.sp, fontWeight = FontWeight.Medium,
                            letterSpacing = (-0.1).sp,
                            modifier = Modifier
                                .clip(RoundedCornerShape(999.dp))
                                .border(0.75.dp, Rule2, RoundedCornerShape(999.dp))
                                .clickable { uriHandler.openUri("/jerome/cv") }
                                .minimumInteractiveComponentSize()
                                .padding(horizontal = 14.dp, vertical = 8.dp)
                        )
                        Spacer(Modifier.width(6.dp))
                        Button(
                            onClick = { onNavigate(Section.Contact) },
                            shape = CircleShape,
                            colors = ButtonDefaults.buttonColors(containerColor = Ink, contentColor = Cream),
                            contentPadding = PaddingValues(horizontal = 18.dp, vertical = 9.dp)
                        ) {
                            Text("Travaillons ensemble →", fontFamily = geist, fontSize = 13.sp, fontWeight = FontWeight.Medium)
                        }
                    }
                } else {
                    Text(
                        "CV ↗",
                        fontFamily = geist, color = Ink, fontSize = 13.sp, fontWeight = FontWeight.Medium,
                        modifier = Modifier
                            .clip(RoundedCornerShape(999.dp))
                            .border(0.75.dp, Rule2, RoundedCornerShape(999.dp))
                            .clickable { uriHandler.openUri("/jerome/cv") }
                            .minimumInteractiveComponentSize()
                            .padding(horizontal = 14.dp, vertical = 8.dp)
                    )
                }
            }
            Box(modifier = Modifier.fillMaxWidth().height(0.5.dp).background(Rule))
        }
    }
}
