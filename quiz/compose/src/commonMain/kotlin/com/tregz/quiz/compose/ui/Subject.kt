package com.tregz.quiz.compose.ui

import androidx.compose.animation.core.animateDpAsState
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.TextAutoSize
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.Icon as MaterialIcon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clipToBounds
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.tooling.preview.Preview
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.tregz.design.motion.MotionSpring
import com.tregz.quiz.compose.ai.Strings
import com.tregz.quiz.compose.ai.SubjectAssessment
import com.tregz.quiz.compose.di.console
import com.tregz.quiz.compose.di.language
import com.tregz.quiz.compose.io.Initializer
import com.tregz.quiz.compose.io.model.Category
import com.tregz.quiz.compose.ui.component.Container
import com.tregz.quiz.compose.ui.component.Icon
import com.tregz.quiz.compose.ui.popup.PopupFailure
import kotlinx.coroutines.CancellationException
import kotlinx.coroutines.launch
import org.jetbrains.compose.resources.painterResource
import tregz.quiz.compose.generated.resources.Res
import tregz.quiz.compose.generated.resources.ic_add
import tregz.quiz.compose.generated.resources.ic_filter
import tregz.quiz.compose.generated.resources.ic_quiz

private const val PAGE_SIZE_FILTERED = 4
private const val PAGE_SIZE_UNFILTERED = 6

@Composable
fun Subject(
    subject: () -> String,
    catalog: () -> Map<String, List<String>>,
    strings: () -> Strings,
    onSelect: (String) -> Unit,
    onEvaluate: suspend (String) -> SubjectAssessment,
    subjects: (() -> List<String>)? = null,
) {
    val catalogMap = catalog()
    var localSeeds by remember { mutableStateOf<Map<String, List<String>>>(emptyMap()) }

    LaunchedEffect(Unit) {
        if (catalogMap.isEmpty() && localSeeds.isEmpty()) {
            localSeeds = Category.seeds()
        }
    }

    val activeCatalog = if (catalogMap.isNotEmpty()) catalogMap else localSeeds
    val subjectList = if (activeCatalog.isNotEmpty()) {
        activeCatalog.values.flatten().distinct()
    } else {
        subjects?.invoke() ?: listOf(Initializer.DEFAULT)
    }
    val isLoading = activeCatalog.isEmpty() && subjectList.size <= 1

    var searchQuery by remember { mutableStateOf("") }
    var selectedCategory by remember { mutableStateOf("all") }
    var isFilterVisible by remember { mutableStateOf(true) }
    var pageIndex by remember(selectedCategory, searchQuery) { mutableStateOf(0) }
    var isEvaluating by remember { mutableStateOf(false) }
    var failure by remember { mutableStateOf<String?>(null) }
    val scope = rememberCoroutineScope()
    val isFr = language.code == "fr"

    failure?.let { message ->
        PopupFailure(message, strings) { failure = null }
    }

    // A category without a quiz yet (all placeholders hidden) gets no chip.
    val categories = buildList {
        Category.all.forEach { if (activeCatalog.isEmpty() || !activeCatalog[it.id].isNullOrEmpty()) add(it.id) }
        activeCatalog.keys.forEach { if (!contains(it) && it != "other" && !activeCatalog[it].isNullOrEmpty()) add(it) }
    }

    val categorySubjects = if (selectedCategory == "all") {
        subjectList
    } else {
        activeCatalog[selectedCategory] ?: emptyList()
    }

    val matchedSubjects = if (searchQuery.isBlank()) {
        categorySubjects
    } else {
        categorySubjects.filter {
            it.contains(searchQuery.trim(), ignoreCase = true)
        }
    }

    val pageSize = if (isFilterVisible) PAGE_SIZE_FILTERED else PAGE_SIZE_UNFILTERED
    val totalPages = maxOf(1, (matchedSubjects.size + pageSize - 1) / pageSize)
    val currentPage = pageIndex.coerceIn(0, totalPages - 1)
    val pagedSubjects = matchedSubjects.drop(currentPage * pageSize).take(pageSize)

    val filterHeight by animateDpAsState(
        targetValue = if (isFilterVisible) 88.dp else 0.dp,
        animationSpec = MotionSpring.spatialDp(),
        label = "SubjectFilterHeight"
    )
    val filterAlpha by animateFloatAsState(
        targetValue = if (isFilterVisible) 1f else 0f,
        animationSpec = MotionSpring.alpha(),
        label = "SubjectFilterAlpha"
    )

    Column(
        modifier = Modifier
            .widthIn(max = 360.dp)
            .fillMaxWidth()
            .padding(horizontal = 12.dp),
        horizontalAlignment = Alignment.CenterHorizontally
    ) {
        // Top row matching Scoreboard: leading add icon, 240dp text field, trailing filter icon
        Box(
            modifier = Modifier.heightIn(min = 82.dp),
            contentAlignment = Alignment.Center
        ) {
            Row(
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.Center
            ) {
                if (isEvaluating) {
                    // Same 48dp footprint as the icon button, so the row does not shift.
                    Box(
                        contentAlignment = Alignment.Center,
                        modifier = Modifier.size(48.dp)
                    ) {
                        CircularProgressIndicator(
                            modifier = Modifier.size(24.dp),
                            color = MaterialTheme.colorScheme.secondary,
                            trackColor = MaterialTheme.colorScheme.surfaceVariant,
                            strokeWidth = 4.dp
                        )
                    }
                } else {
                    Icon(Res.drawable.ic_add, strings().btAdd, enabled = searchQuery.isNotBlank()) {
                        val candidate = searchQuery.trim()
                        isEvaluating = true
                        scope.launch {
                            try {
                                when (val assessment = onEvaluate(candidate)) {
                                    is SubjectAssessment.Valid -> {
                                        searchQuery = ""
                                        onSelect(assessment.formatted)
                                    }
                                    is SubjectAssessment.Covered -> {
                                        failure = "${strings().txSubjectCovered} ${assessment.alike}"
                                    }
                                    is SubjectAssessment.Unqualified -> {
                                        failure = "${strings().txSubjectUnqualified} ${assessment.reason}".trim()
                                    }
                                }
                            } catch (ex: CancellationException) {
                                throw ex
                            } catch (ex: Throwable) {
                                console.log("Subject", "Add", ex.message)
                                failure = strings().txAuthPermissionsFailure
                            } finally {
                                isEvaluating = false
                            }
                        }
                    }
                }

                OutlinedTextField(
                    modifier = Modifier.width(240.dp),
                    value = searchQuery,
                    onValueChange = { searchQuery = it },
                    placeholder = {
                        Text(
                            if (isFr) "Rechercher un quiz..." else "Search quizzes...",
                            fontSize = 13.sp
                        )
                    },
                    trailingIcon = {
                        if (searchQuery.isNotEmpty()) {
                            Text(
                                text = "✕",
                                fontSize = 14.sp,
                                color = Color.Gray,
                                modifier = Modifier
                                    .clickable { searchQuery = "" }
                                    .padding(8.dp)
                            )
                        }
                    },
                    singleLine = true
                )

                Icon(Res.drawable.ic_filter, if (isFr) "Filtres" else "Filters") {
                    val firstVisible = currentPage * pageSize
                    isFilterVisible = !isFilterVisible
                    val newPageSize = if (isFilterVisible) PAGE_SIZE_FILTERED else PAGE_SIZE_UNFILTERED
                    pageIndex = firstVisible / newPageSize
                }
            }
        }

        Spacer(modifier = Modifier.height(8.dp))

        // Fixed-height container (258dp) keeping bottom page count stationary across filter toggles
        Box(
            modifier = Modifier
                .fillMaxWidth()
                .height(258.dp)
                .clipToBounds(),
            contentAlignment = Alignment.TopCenter
        ) {
            Column(
                modifier = Modifier.fillMaxSize(),
                horizontalAlignment = Alignment.CenterHorizontally
            ) {
                // Category filter chips in two rows
                Box(
                    modifier = Modifier
                        .fillMaxWidth()
                        .height(filterHeight)
                        .graphicsLayer {
                            alpha = MotionSpring.alphaOf(filterAlpha)
                            translationY = -(88.dp - filterHeight).toPx()
                            clip = true
                        }
                ) {
                    val allFilters = listOf("all") + categories
                    val mid = (allFilters.size + 1) / 2
                    val firstRow = allFilters.take(mid)
                    val secondRow = allFilters.drop(mid)

                    Column(
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(top = 4.dp, bottom = 24.dp),
                        verticalArrangement = Arrangement.spacedBy(4.dp),
                        horizontalAlignment = Alignment.CenterHorizontally
                    ) {
                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.spacedBy(4.dp),
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            firstRow.forEach { catId ->
                                val label = if (catId == "all") {
                                    if (isFr) "Tout" else "All"
                                } else {
                                    Category.labelFor(catId, isFr)
                                }
                                CategoryChip(
                                    label = label,
                                    isSelected = selectedCategory == catId,
                                    enabled = isFilterVisible,
                                    onClick = { selectedCategory = catId },
                                    modifier = Modifier.weight(1f)
                                )
                            }
                        }
                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.spacedBy(4.dp),
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            secondRow.forEach { catId ->
                                val label = if (catId == "all") {
                                    if (isFr) "Tout" else "All"
                                } else {
                                    Category.labelFor(catId, isFr)
                                }
                                CategoryChip(
                                    label = label,
                                    isSelected = selectedCategory == catId,
                                    enabled = isFilterVisible,
                                    onClick = { selectedCategory = catId },
                                    modifier = Modifier.weight(1f)
                                )
                            }
                        }
                    }
                }

                // Listing container
                Box(
                    modifier = Modifier
                        .fillMaxWidth()
                        .weight(1f)
                        .clipToBounds(),
                    contentAlignment = Alignment.TopCenter
                ) {
                    if (isLoading && subjectList.size <= 1) {
                        Box(
                            modifier = Modifier.fillMaxSize(),
                            contentAlignment = Alignment.Center
                        ) {
                            CircularProgressIndicator(
                                modifier = Modifier.size(32.dp),
                                color = MaterialTheme.colorScheme.secondary,
                                strokeWidth = 3.dp
                            )
                        }
                    } else if (matchedSubjects.isEmpty()) {
                        Box(
                            modifier = Modifier.fillMaxSize(),
                            contentAlignment = Alignment.Center
                        ) {
                            Text(
                                text = if (isFr) "Aucun quiz trouvé" else "No quizzes found",
                                color = Color.Gray,
                                fontSize = 14.sp
                            )
                        }
                    } else {
                        Column(
                            modifier = Modifier.fillMaxWidth(),
                            verticalArrangement = Arrangement.spacedBy(6.dp)
                        ) {
                            pagedSubjects.forEach { item ->
                                val isCurrent = item.equals(subject(), ignoreCase = true)
                                SubjectCard(
                                    title = item,
                                    isCurrent = isCurrent,
                                    onClick = { onSelect(item) }
                                )
                            }
                        }
                    }
                }
            }
        }

        // Fixed-height pagination container (32dp) to prevent layout shifts
        Box(
            modifier = Modifier.fillMaxWidth().height(32.dp),
            contentAlignment = Alignment.Center
        ) {
            if (totalPages > 1) {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Text(
                        text = if (isFr) "◄ Préc." else "◄ Prev",
                        color = if (currentPage > 0) MaterialTheme.colorScheme.primary else Color.Gray,
                        fontSize = 13.sp,
                        fontWeight = FontWeight.SemiBold,
                        modifier = Modifier
                            .clickable(
                                enabled = currentPage > 0,
                                interactionSource = null,
                                indication = null
                            ) { pageIndex = currentPage - 1 }
                            .padding(horizontal = 6.dp, vertical = 4.dp)
                    )
                    Text(
                        text = "${currentPage + 1} / $totalPages",
                        color = MaterialTheme.colorScheme.onSurface,
                        fontWeight = FontWeight.Medium,
                        fontSize = 13.sp
                    )
                    Text(
                        text = if (isFr) "Suiv. ►" else "Next ►",
                        color = if (currentPage < totalPages - 1) MaterialTheme.colorScheme.primary else Color.Gray,
                        fontSize = 13.sp,
                        fontWeight = FontWeight.SemiBold,
                        modifier = Modifier
                            .clickable(
                                enabled = currentPage < totalPages - 1,
                                interactionSource = null,
                                indication = null
                            ) { pageIndex = currentPage + 1 }
                            .padding(horizontal = 6.dp, vertical = 4.dp)
                    )
                }
            }
        }
    }
}

@Composable
private fun CategoryChip(
    label: String,
    isSelected: Boolean,
    enabled: Boolean = true,
    onClick: () -> Unit,
    modifier: Modifier = Modifier
) {
    val bgColor = if (isSelected) Color(0xFFCE9720) else Color(0xFF222634)
    val textColor = if (isSelected) Color.White else Color(0xFF9AA4B8)
    Box(
        modifier = modifier
            .height(28.dp)
            .background(bgColor, RoundedCornerShape(14.dp))
            .clickable(enabled = enabled, onClick = onClick)
            .padding(horizontal = 4.dp),
        contentAlignment = Alignment.Center
    ) {
        Text(
            text = label,
            modifier = Modifier.fillMaxWidth(),
            color = textColor,
            textAlign = TextAlign.Center,
            fontWeight = FontWeight.SemiBold,
            maxLines = 1,
            softWrap = false,
            autoSize = TextAutoSize.StepBased(minFontSize = 7.sp, maxFontSize = 11.sp, stepSize = 0.5.sp)
        )
    }
}

@Composable
private fun SubjectCard(
    title: String,
    isCurrent: Boolean,
    onClick: () -> Unit
) {
    val bgColor = if (isCurrent) Color(0xFFCE9720) else Color(0xFF1E222D)
    val borderColor = if (isCurrent) Color(0xFFCE9720) else Color(0xFF333846)

    Row(
        modifier = Modifier
            .fillMaxWidth()
            .height(38.dp)
            .background(bgColor, RoundedCornerShape(8.dp))
            .border(1.dp, borderColor, RoundedCornerShape(8.dp))
            .clickable(onClick = onClick)
            .padding(horizontal = 12.dp),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.SpaceBetween
    ) {
        Row(
            modifier = Modifier.weight(1f),
            verticalAlignment = Alignment.CenterVertically
        ) {
            MaterialIcon(
                painter = painterResource(Res.drawable.ic_quiz),
                contentDescription = title,
                tint = if (isCurrent) Color.White else MaterialTheme.colorScheme.primary,
                modifier = Modifier.size(18.dp)
            )
            Spacer(modifier = Modifier.width(8.dp))
            Text(
                text = title,
                fontSize = 13.sp,
                fontWeight = if (isCurrent) FontWeight.Bold else FontWeight.Normal,
                maxLines = 1,
                overflow = TextOverflow.Ellipsis,
                color = Color.White
            )
        }
        if (isCurrent) {
            Text(
                text = "✓",
                color = Color.White,
                fontWeight = FontWeight.Bold,
                fontSize = 13.sp
            )
        }
    }
}

@Composable
@Preview
fun SubjectPreview() {
    Container {
        Subject(
            subject = { "The Beatles" },
            catalog = {
                mapOf("music" to listOf("The Beatles", "The Rolling Stones", "Queen", "Pink Floyd"))
            },
            strings = { Strings.instance },
            onSelect = {},
            onEvaluate = { SubjectAssessment.Valid(it) }
        )
    }
}
