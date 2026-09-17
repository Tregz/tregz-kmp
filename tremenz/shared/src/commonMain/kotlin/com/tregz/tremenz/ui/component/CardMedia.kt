package com.tregz.tremenz.ui.component

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.tregz.tremenz.io.model.ModelData
import com.tregz.tremenz.ui.icon.IconKey
import com.tregz.tremenz.ui.icon.iconPainter
import com.tregz.tremenz.ui.media.MediaImage

@Composable
fun CardMedia(
    media: ModelData.Media,
    isPlaying: Boolean,
    isPreparing: Boolean = false,
    onPlayClick: () -> Unit,
    onInfoClick: () -> Unit
) {
    Card(
        modifier = Modifier
            .fillMaxWidth()
            .padding(horizontal = 12.dp, vertical = 6.dp),
        colors = CardDefaults.cardColors(
            containerColor = Color(0xFF191418)
        ),
        shape = RoundedCornerShape(8.dp)
    ) {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .padding(8.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            // Cover Image
            MediaImage(
                url = media.posterUrl,
                contentDescription = "Cover Image",
                modifier = Modifier
                    .size(64.dp)
                    .clip(RoundedCornerShape(4.dp))
                    .background(Color.DarkGray),
                contentScale = ContentScale.Crop
            )

            Spacer(modifier = Modifier.width(12.dp))

            // Titles & Metadata
            Column(
                modifier = Modifier.weight(1f)
            ) {
                Text(
                    text = media.toString(),
                    color = Color.White,
                    fontSize = 16.sp,
                    fontWeight = FontWeight.Bold
                )
                Text(
                    text = "Year: ${media.year} • Genre: ${media.genre}",
                    color = Color.LightGray,
                    fontSize = 12.sp
                )
            }

            // Details Button
            IconButton(onClick = onInfoClick) {
                Icon(
                    painter = iconPainter(IconKey.INFO),
                    contentDescription = "Details",
                    tint = Color.LightGray
                )
            }

            // Play Button
            IconButton(onClick = onPlayClick) {
                Icon(
                    painter = iconPainter(if (isPlaying) IconKey.PAUSE else IconKey.PLAY),
                    contentDescription = if (isPlaying) "Pause" else "Play",
                    tint = Color(0xFFBF0D00),
                    modifier = Modifier.size(32.dp)
                )
            }
        }
    }
}
