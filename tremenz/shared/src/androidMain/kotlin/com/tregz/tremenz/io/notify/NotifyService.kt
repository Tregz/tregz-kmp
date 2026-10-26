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

class NotifyService : Service(), NotifyPlayback {

    private val binder = MainBinder()
    private lateinit var manager: NotificationManager
    private lateinit var notification: NotificationCompat.Builder
    private lateinit var tiny: RemoteViews

    /** True while the notification is pinned as this service's foreground notification. */
    @Volatile
    var isForeground = false
        private set

    override fun onBind(p0: Intent?): IBinder = binder

    // The notification and its remote views are built once so later state changes only swap the
    // icon instead of resetting every other field.
    override fun onCreate() {
        super.onCreate()
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O)
            NotifyChannel(this)
        manager = getSystemService(NOTIFICATION_SERVICE) as NotificationManager
        notification = NotificationCompat.Builder(applicationContext, CHANNEL_ID).also {
            it.setAutoCancel(false)
            it.setCategory(Notification.CATEGORY_SERVICE)
            it.setContentText(getString(R.string.service_notification_message)) // TODO: remove?
            it.setContentTitle(getString(R.string.service_notification_title))
            it.setOnlyAlertOnce(true) // updates swap the icon, they never re-alert

            // Tapping the body brings the app back
            packageManager.getLaunchIntentForPackage(packageName)?.let { launch ->
                launch.flags = Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_RESET_TASK_IF_NEEDED
                it.setContentIntent(PendingIntent.getActivity(
                    this, OPEN_ID, launch, PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
                ))
            }

            // Collapsed remote view
            val id: Int = R.layout.notification_main
            tiny = RemoteViews(applicationContext.packageName, id).apply {
                setTextViewText(R.id.title, getString(R.string.app_name))
            }

            // Button clicks, one explicit broadcast per action
            val flags = PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
            val play = PendingIntent.getBroadcast(
                this, BUTTON_ID, Intent(this, ReceiverMain::class.java).setAction(ReceiverMain.ON_PLAY), flags
            )
            tiny.setOnClickPendingIntent(R.id.play, play)
            val exit = PendingIntent.getBroadcast(
                this, BUTTON_ID + 1, Intent(this, ReceiverMain::class.java).setAction(ReceiverMain.ON_EXIT), flags
            )
            tiny.setOnClickPendingIntent(R.id.exit, exit)
            it.setCustomContentView(tiny)

            it.setOngoing(true) // no close button and not affected by the "Clear all" button
            it.setSmallIcon(R.drawable.ic_launcher_foreground)
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.N)
                it.setStyle(NotificationCompat.DecoratedCustomViewStyle())
            it.setTicker(getString(R.string.service_notification_title))
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
                it.setForegroundServiceBehavior(Notification.FOREGROUND_SERVICE_IMMEDIATE)
            }
        }
    }

    override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {
        try {
            startForeground(SERVICE_ID, notification.build())
            isForeground = true
        } catch (ex: Exception) {
            // Without a foreground notification the system kills the process with an
            // uncatchable timeout exception, so give up cleanly instead.
            Log.e(this::class.simpleName, "startForeground refused", ex)
            stopSelf()
        }
        // Nothing to restore after a kill: the player and its receiver live in the Activity.
        return START_NOT_STICKY
    }

    /** Exit pressed: take the notification down and end the service. Playback is stopped by the host. */
    fun onExitPressed() {
        onStopForeground()
        stopSelf()
    }

    override fun onPlayChanged(isPlaying: Boolean) {
        if (!::tiny.isInitialized || !::manager.isInitialized || !::notification.isInitialized) return
        val drw = if (isPlaying) MediaRouterR.drawable.ic_media_play_light
        else MediaRouterR.drawable.ic_media_pause_light
        tiny.setImageViewResource(R.id.play, drw)
        // A notification re-posted after Exit would linger with no service behind it.
        if (isForeground) manager.notify(SERVICE_ID, notification.build())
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
        stopSelf()
        super.onTaskRemoved(rootIntent)
    }

    override fun onDestroy() {
        onStopForeground()
        super.onDestroy()
    }

    private fun onStopForeground() {
        isForeground = false
        stopForeground(STOP_FOREGROUND_REMOVE)
    }

    inner class MainBinder : Binder() {
        val service: NotifyService get() = this@NotifyService
    }

    companion object {
        private const val SERVICE_ID = 1
        // A new id: an existing channel keeps its old importance and vibration forever.
        const val CHANNEL_ID = "com.tregz.tremenz.notification_channel.silent"
        const val BUTTON_ID = 123
        private const val OPEN_ID = 125
    }
}
