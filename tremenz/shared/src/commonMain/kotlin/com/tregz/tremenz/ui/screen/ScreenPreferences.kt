package com.tregz.tremenz.ui.screen

import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.material3.minimumInteractiveComponentSize
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.tooling.preview.Preview
import androidx.compose.ui.unit.dp
import com.tregz.polyglot.di.language
import com.tregz.tremenz.ui.icon.IconKey
import com.tregz.tremenz.ui.icon.iconPainter
import com.tregz.tremenz.ui.label.LabelKey
import com.tregz.tremenz.ui.label.labelText
import com.tregz.tremenz.ui.theme.TregzTheme

const val PRIVACY_URL = "https://tremenz.com/privacy.html"
const val PRIVACY_URL_FR = "https://tremenz.com/fr/privacy.html"

fun privacyUrl(languageCode: String = language.code): String =
    if (languageCode == "fr") PRIVACY_URL_FR else PRIVACY_URL

/**
 * Android settings screen: sharing and legal links.
 */
@Composable
fun ScreenPreferences(
    onShareWebsite: () -> Unit,
    onOpenLink: (String) -> Unit,
    modifier: Modifier = Modifier
) {
    val scheme = MaterialTheme.colorScheme
    val policyUrl = privacyUrl()
    Box(
        modifier = modifier.fillMaxSize(),
        contentAlignment = Alignment.TopCenter
    ) {
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .widthIn(max = 840.dp)
                .verticalScroll(rememberScrollState())
                .padding(vertical = 8.dp)
        ) {
            Text(
                text = labelText(LabelKey.ACTION_SHARE),
                color = scheme.primary,
                style = MaterialTheme.typography.titleSmall,
                modifier = Modifier.padding(horizontal = 16.dp, vertical = 8.dp)
            )

            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .minimumInteractiveComponentSize()
                    .clickable(onClick = onShareWebsite)
                    .padding(horizontal = 16.dp, vertical = 12.dp),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.SpaceBetween
            ) {
                Column(modifier = Modifier.weight(1f)) {
                    Text(
                        text = labelText(LabelKey.SHARE_WEBSITE),
                        color = scheme.onBackground,
                        style = MaterialTheme.typography.bodyLarge
                    )
                    Text(
                        text = "https://tremenz.com/",
                        color = scheme.onSurfaceVariant,
                        style = MaterialTheme.typography.bodyMedium
                    )
                }
                Icon(
                    painter = iconPainter(IconKey.SHARE),
                    contentDescription = null,
                    tint = scheme.onSurfaceVariant
                )
            }

            Text(
                text = labelText(LabelKey.SETTINGS_LEGAL),
                color = scheme.primary,
                style = MaterialTheme.typography.titleSmall,
                modifier = Modifier.padding(start = 16.dp, end = 16.dp, top = 16.dp, bottom = 8.dp)
            )

            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .minimumInteractiveComponentSize()
                    .clickable { onOpenLink(policyUrl) }
                    .padding(horizontal = 16.dp, vertical = 12.dp),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.SpaceBetween
            ) {
                Column(modifier = Modifier.weight(1f)) {
                    Text(
                        text = labelText(LabelKey.PRIVACY_POLICY),
                        color = scheme.onBackground,
                        style = MaterialTheme.typography.bodyLarge
                    )
                    Text(
                        text = policyUrl,
                        color = scheme.onSurfaceVariant,
                        style = MaterialTheme.typography.bodyMedium
                    )
                }
                Icon(
                    painter = iconPainter(IconKey.INFO),
                    contentDescription = null,
                    tint = scheme.onSurfaceVariant
                )
            }
        }
    }
}

@Preview
@Composable
private fun ScreenPreferencesPreview() {
    TregzTheme {
        Surface {
            ScreenPreferences(
                onShareWebsite = {},
                onOpenLink = {}
            )
        }
    }
}
