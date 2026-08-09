package com.tregz.tremenz.io.services.notification

import android.app.Notification
import android.app.NotificationChannel
import android.app.NotificationManager
import android.content.Context
import android.content.Context.NOTIFICATION_SERVICE
import android.graphics.Color
import android.os.Build
import androidx.annotation.RequiresApi
import com.tregz.tremenz.io.services.notification.NotificationService.Companion.CHANNEL_ID

@RequiresApi(Build.VERSION_CODES.O)
class NotificationChannel(context: Context) {

    init {
        (context.getSystemService(NOTIFICATION_SERVICE) as? NotificationManager)?.let {
            val channel = Channel.CHANNEL_1
            it.createNotificationChannel(NotificationChannel(
                channel.id,
                channel.title,
                channel.importance).also { notification ->
                notification.lightColor = Color.RED
                notification.vibrationPattern = longArrayOf(0, 500)
                notification.lockscreenVisibility = Notification.VISIBILITY_PUBLIC
                notification.enableLights(true)
                notification.enableVibration(true)
            })
        }
    }

    /** @property title user-visible description of the channel. */
    enum class Channel(val id: String, val title: CharSequence, val importance: Int) {
        CHANNEL_1(
            CHANNEL_ID,
            "Background service",
            NotificationManager.IMPORTANCE_DEFAULT)
    }
}