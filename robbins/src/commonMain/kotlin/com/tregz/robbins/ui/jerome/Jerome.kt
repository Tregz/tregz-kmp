package com.tregz.robbins.ui.jerome

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.layout.onGloballyPositioned
import androidx.compose.ui.layout.positionInRoot
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.tooling.preview.Preview
import androidx.compose.ui.unit.dp
import kotlinx.coroutines.launch

enum class Section {
    Home, About, Portfolio, Contact
}

@Composable
fun Jerome(onBack: () -> Unit) {
    val geist = GeistFamily
    val mono  = GeistMonoFamily
    val serif = InstrumentSerifFamily

    val scrollState = rememberScrollState()
    val scope       = rememberCoroutineScope()
    val density     = LocalDensity.current
    val navPx       = remember(density) { with(density) { 65.dp.toPx().toInt() } }

    // Stable section scroll offsets: positionInRoot().y (layout coords, unaffected by scroll)
    // minus nav bar height gives the exact animateScrollTo target for each section.
    var aboutY  by remember { mutableStateOf(0) }
    var skillsY by remember { mutableStateOf(0) }
    var contactY by remember { mutableStateOf(0) }
    val navigate: (Section) -> Unit = { section ->
        scope.launch {
            when (section) {
                Section.About     -> scrollState.animateScrollTo(aboutY)
                Section.Portfolio -> scrollState.animateScrollTo(skillsY)
                Section.Contact   -> scrollState.animateScrollTo(contactY)
                else -> scrollState.animateScrollTo(0)
            }
        }
    }

    Box(modifier = Modifier.fillMaxSize().background(Cream)) {
        // Max-width centering wrapper — matches HTML max-width container behaviour
        BoxWithConstraints(modifier = Modifier.fillMaxWidth(), contentAlignment = Alignment.TopCenter) {
            // Wider windows get a wider column so the page does not sit as a narrow strip.
            val contentMax = if (maxWidth >= 1600.dp) 1280.dp else 1100.dp
            Column(
                modifier = Modifier
                    .widthIn(max = contentMax)
                    .fillMaxWidth()
                    .verticalScroll(scrollState)
                    .padding(top = 65.dp)
            ) {
                JeromeHero(geist, mono, serif, navigate)
                JeromeMarquee(serif)
                Box(modifier = Modifier.onGloballyPositioned { coords ->
                    aboutY = (coords.positionInRoot().y - navPx).toInt().coerceAtLeast(0)
                }) { JeromeAbout(geist, mono, serif) }


                Box(modifier = Modifier.onGloballyPositioned { coords ->
                    skillsY = (coords.positionInRoot().y - navPx).toInt().coerceAtLeast(0)
                }) { JeromeSkills(geist, mono, serif) }

                JeromeExpertise(geist, mono, serif)

                Box(modifier = Modifier.onGloballyPositioned { coords ->
                    contactY = (coords.positionInRoot().y - navPx).toInt().coerceAtLeast(0)
                }) { JeromeContact(geist, mono, serif) }
                JeromeFooter(mono)
            }
        }
        JeromeNavBar(
            onBack    = onBack,
            geist     = geist, mono = mono, serif = serif,
            onNavigate = navigate
        )
    }
}

@Preview(device = "id:pixel_tablet")
@Composable
private fun JeromePreview() {
    Jerome {}
}
