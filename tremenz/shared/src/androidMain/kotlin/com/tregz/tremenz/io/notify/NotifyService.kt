package com.tregz.tremenz.io.notify

import android.app.Notification
import android.app.NotificationManager
import android.app.PendingIntent
import android.app.Service
import android.content.Intent
import android.os.Binder
import android.os.Build
import android.os.IBinder
import android.util.Log
import android.widget.RemoteViews
import androidx.core.app.NotificationCompat
import androidx.mediarouter.R as MediaRouterR
import com.google.android.gms.cast.framework.CastContext
import com.tregz.tremenz.R
import com.tregz.tremenz.io.receiver.ReceiverMain
import com.tregz.tremenz.io.build.BuildUtil

class NotifyService : Service(), NotifyPlayback {

    private val binder = MainBinder()
    private lateinit var manager: NotificationManager
    private lateinit var notification: NotificationCompat.Builder
    private lateinit var tiny: RemoteViews

    override fun onBind(p0: Intent?): IBinder {
        return binder
    }

    override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {
        if (BuildUtil.getSdkVersion() >= Build.VERSION_CODES.O)
            NotifyChannel(this)
        manager = getSystemService(NOTIFICATION_SERVICE) as NotificationManager
        notification = NotificationCompat.Builder(applicationContext, CHANNEL_ID).also {
            it.setAutoCancel(true) // automatically canceled when the user clicks it
            it.setCategory(Notification.CATEGORY_SERVICE)
            it.setContentText(getString(R.string.service_notification_message)) // TODO: remove?
            it.setContentTitle(getString(R.string.service_notification_title))

            // Collapsed remote view
            val id: Int = R.layout.notification_main
            tiny = RemoteViews(applicationContext.packageName, id).apply {
                setTextViewText(R.id.title, getString(R.string.app_name))
            }

            // Expanded remote view
            //it.setCustomBigContentView(RemoteViews(applicationContext.packageName, id))

            // Button clicks
            val intent = Intent(this, ReceiverMain::class.java)
            val flags = PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
            intent.action = ReceiverMain.ON_PLAY
            val play = PendingIntent.getBroadcast(this, BUTTON_ID, intent, flags)
            tiny.setOnClickPendingIntent(R.id.play, play)
            intent.action = ReceiverMain.ON_EXIT
            val exit = PendingIntent.getBroadcast(this, BUTTON_ID, intent, flags)
            tiny.setOnClickPendingIntent(R.id.exit, exit)
            it.setCustomContentView(tiny)

            it.setOngoing(true) // no close button and not affected by the "Clear all" button
            //it.setPriority(Priority.Low)
            it.setSmallIcon(R.drawable.ic_launcher_foreground)
            if (BuildUtil.getSdkVersion() >= Build.VERSION_CODES.N)
                it.setStyle(NotificationCompat.DecoratedCustomViewStyle())
            it.setTicker(getString(R.string.service_notification_title))
        }
        // TODO will crash on app closing
        if (BuildUtil.getSdkVersion() >= Build.VERSION_CODES.S) {
            notification.setForegroundServiceBehavior(Notification.FOREGROUND_SERVICE_IMMEDIATE)
        }
        try {
            startForeground(SERVICE_ID, notification.build())
        } catch (ex: Exception) {
            Log.e(this::class.simpleName, "", ex)
        }
        return super.onStartCommand(intent, flags, startId)
    }

    override fun onLowMemory() {
        // do nothing
    }

    fun onExitPressed() {
        onStopForeground()
    }

    override fun onPlayChanged(isPlaying: Boolean) {
        if (!::tiny.isInitialized || !::manager.isInitialized || !::notification.isInitialized) return
        val drw = if (isPlaying) MediaRouterR.drawable.ic_media_play_light
        else MediaRouterR.drawable.ic_media_pause_light
        tiny.setImageViewResource(R.id.play, drw)
        manager.notify(SERVICE_ID, notification.build())
    }

    override fun onTaskRemoved(rootIntent: Intent?) {
        try {
            val avCastContext = CastContext.getSharedInstance(this)
            val avRemoteMediaClient = avCastContext.sessionManager.currentCastSession?.remoteMediaClient
            avRemoteMediaClient?.let { if (it.isPlaying) it.stop() }
        } catch (e: Exception) {
            Log.w(this::class.simpleName, "CastContext unavailable: ${e.message}")
        }

        onStopForeground()
        super.onTaskRemoved(rootIntent)
    }

    private fun onStopForeground() {
        if (BuildUtil.getSdkVersion() >= Build.VERSION_CODES.N)
            stopForeground(STOP_FOREGROUND_REMOVE)
    }

    inner class MainBinder : Binder() {
        val service: NotifyService get() = this@NotifyService
    }

    companion object Companion {
        private const val SERVICE_ID = 1
        const val CHANNEL_ID = "com.tregz.tremenz.notification_channel"
        const val BUTTON_ID = 123
    }
}