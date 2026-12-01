package com.tregz.tremenz.io.notify

import android.app.Notification
import android.app.NotificationChannel
import android.app.NotificationManager
import android.content.Context
import android.os.Build
import androidx.annotation.RequiresApi
import androidx.core.content.getSystemService

@RequiresApi(Build.VERSION_CODES.O)
class NotifyChannel(context: Context) {

    init {
        context.getSystemService<NotificationManager>()?.let {
            // Low importance: a silent, persistent transport notification that never buzzes or
            // heads-up on every play/pause update.
            it.createNotificationChannel(NotificationChannel(
                NotifyService.CHANNEL_ID,
                "Background service",
                NotificationManager.IMPORTANCE_LOW
            ).also { notification ->
                notification.lockscreenVisibility = Notification.VISIBILITY_PUBLIC
                notification.enableLights(false)
                notification.enableVibration(false)
                notification.setShowBadge(false)
            })
        }
    }
}
