package com.tregz.tremenz.io.notify

import android.app.Notification
import android.app.NotificationChannel
import android.app.NotificationManager
import android.content.Context
import android.graphics.Color
import android.os.Build
import androidx.annotation.RequiresApi
import androidx.core.content.getSystemService

@RequiresApi(Build.VERSION_CODES.O)
class NotifyChannel(context: Context) {

    init {
        context.getSystemService<NotificationManager>()?.let {
            it.createNotificationChannel(NotificationChannel(
                NotifyService.CHANNEL_ID,
                "Background service",
                NotificationManager.IMPORTANCE_DEFAULT
            ).also { notification ->
                notification.lightColor = Color.RED
                notification.vibrationPattern = longArrayOf(0, 500)
                notification.lockscreenVisibility = Notification.VISIBILITY_PUBLIC
                notification.enableLights(true)
                notification.enableVibration(true)
            })
        }
    }
}