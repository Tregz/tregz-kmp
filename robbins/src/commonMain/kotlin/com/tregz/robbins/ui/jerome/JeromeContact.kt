package com.tregz.robbins.ui.jerome

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

// ── Contact ───────────────────────────────────────────────────────────────────

@Composable
internal fun JeromeContact(
    geist: FontFamily,
    mono: FontFamily,
    serif: FontFamily,
) {
    Column(modifier = Modifier.fillMaxWidth().background(Ink).padding(horizontal = 24.dp).padding(top = 56.dp, bottom = 40.dp)) {
        Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(10.dp), modifier = Modifier.padding(bottom = 32.dp)) {
            Box(modifier = Modifier.size(7.dp).clip(CircleShape).background(Accent))
            Text("BESOIN D'AIDE AVEC UN PROJET ?", fontFamily = mono, color = Cream.copy(alpha = 0.5f), fontSize = 11.sp, letterSpacing = 1.4.sp)
        }

        Box(modifier = Modifier.fillMaxWidth().height(0.5.dp).background(Cream.copy(alpha = 0.15f)))
        Spacer(Modifier.height(32.dp))

        ContactBlock("Courriel",       "jerome@tregz.com", "Réponse sous 48 h",          geist, mono)
        Spacer(Modifier.height(28.dp))
        ContactBlock("Basé à",         "Québec, Canada",     "UTC −05:00 · à distance",    geist, mono)
    }
}

@Composable
private fun ContactBlock(label: String, value: String, sub: String, geist: FontFamily, mono: FontFamily) {
    Column {
        Text(label.uppercase(), fontFamily = mono, color = Cream.copy(alpha = 0.4f), fontSize = 10.5.sp, letterSpacing = 1.4.sp)
        Spacer(Modifier.height(12.dp))
        Text(value, fontFamily = geist, color = Cream, fontSize = 18.sp, fontWeight = FontWeight.Medium, letterSpacing = (-0.1).sp, lineHeight = 22.sp)
        Spacer(Modifier.height(6.dp))
        Text(sub, fontFamily = mono, color = Cream.copy(alpha = 0.55f), fontSize = 13.sp)
    }
}

// ── Footer ────────────────────────────────────────────────────────────────────

@Composable
internal fun JeromeFooter(mono: FontFamily) {
    Column(modifier = Modifier.fillMaxWidth().background(Ink)) {
        Box(modifier = Modifier.fillMaxWidth().height(0.5.dp).background(Cream.copy(alpha = 0.12f)))
        Row(modifier = Modifier.fillMaxWidth().padding(horizontal = 24.dp, vertical = 24.dp), horizontalArrangement = Arrangement.SpaceBetween, verticalAlignment = Alignment.CenterVertically) {
            Text("© 2026 · Jérôme Robbins, dev", fontFamily = mono, color = Cream.copy(alpha = 0.55f), fontSize = 11.5.sp, letterSpacing = 0.4.sp)
            Text("v 3.0 · robbins.ca/jerome", fontFamily = mono, color = Cream.copy(alpha = 0.55f), fontSize = 11.5.sp, letterSpacing = 0.4.sp)
        }
    }
}
