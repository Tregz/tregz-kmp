package com.tregz.robbins.ui.jerome

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.layout.widthIn
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.SpanStyle
import androidx.compose.ui.text.buildAnnotatedString
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.withStyle
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import tregz.robbins.generated.resources.Res
import tregz.robbins.generated.resources.banana2

// ── About ─────────────────────────────────────────────────────────────────────

@Composable
internal fun JeromeAbout(
    geist: FontFamily,
    mono: FontFamily,
    serif: FontFamily,
) {
    Column(modifier = Modifier.fillMaxWidth().padding(horizontal = 24.dp, vertical = 56.dp)) {
        JeromeTitle("01", "Profil", mono)
        SectionTitle(buildAnnotatedString {
            withStyle(SpanStyle(fontFamily = geist, color = Ink)) { append("À ") }
            withStyle(SpanStyle(fontFamily = serif, color = Accent, fontStyle = FontStyle.Italic, fontWeight = FontWeight.Normal)) { append("propos") }
            withStyle(SpanStyle(fontFamily = geist, color = Ink)) { append(" de moi —\n10 ans à façonner du mobile.") }
        }, geist)

        BoxWithConstraints {
            val isWide = maxWidth >= WIDE_SECTION
            val text: @Composable (Modifier) -> Unit = { modifier ->
                Column(modifier) {
                    listOf(
                        "Depuis 2021, je dirige le développement des applications mobiles de Simaudio. Ces applications communiquent avec les produits Simaudio, pour les configurer, synchroniser leur états et leurs envoyer des commandes.",
                        "Auparavant, j'ai été travailleur autonome, chargé de cours au collégial en développement d'applications mobiles et chargé du développement d'une application mobile pour une entreprise en démarrage",
                        "Je suis également actif dans la communauté. Localement, je participe aux rencontres de programmeurs en informatique."
                    ).forEach { para ->
                        Text(para, fontFamily = geist, color = Ink2, fontSize = 17.sp, lineHeight = 28.sp, modifier = Modifier.padding(bottom = 18.dp))
                    }

                    MetaRow("Rôle",       "Développeur d'applications mobiles",  "01", geist, mono)
                    MetaRow("Formation",  "Informatique, en applications mobiles", "02", geist, mono)
                    MetaRow("Langues",    "Français · Anglais",           "03", geist, mono)
                    MetaRow("Communauté", "Meetups",      "04", geist, mono)
                }
            }
            val photo: @Composable (Modifier) -> Unit = { modifier ->
                Box(modifier) {
                    PhotoPlaceholder(Res.drawable.banana2, "img · 4:5", "Portrait — bureau / home office", 4f / 5f, mono)
                }
            }
            if (isWide) {
                Row(horizontalArrangement = Arrangement.spacedBy(56.dp), verticalAlignment = Alignment.Top) {
                    text(Modifier.weight(1.3f))
                    photo(Modifier.weight(1f).widthIn(max = 420.dp))
                }
            } else {
                Column {
                    text(Modifier)
                    Spacer(Modifier.height(40.dp))
                    photo(Modifier)
                }
            }
        }
    }
}

@Composable
private fun MetaRow(key: String, value: String, n: String, geist: FontFamily, mono: FontFamily) {
    Column {
        Row(modifier = Modifier.fillMaxWidth().padding(vertical = 14.dp), verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(24.dp)) {
            Text(key.uppercase(), fontFamily = mono, color = Ink3, fontSize = 12.sp, letterSpacing = 0.8.sp, modifier = Modifier.widthIn(min = 100.dp, max = 140.dp))
            Text(value, fontFamily = geist, color = Ink, fontSize = 14.sp, fontWeight = FontWeight.Medium, modifier = Modifier.weight(1f))
            Text(n, fontFamily = mono, color = Ink3, fontSize = 11.5.sp)
        }
        Box(modifier = Modifier.fillMaxWidth().height(0.5.dp).background(Rule))
    }
}
