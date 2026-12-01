package com.tregz.tremenz.io.cast

import android.content.Context
import android.util.Log
import com.google.android.gms.cast.CastMediaControlIntent
import com.google.android.gms.cast.framework.CastOptions
import com.google.android.gms.cast.framework.CastOptions.Builder
import com.google.android.gms.cast.framework.OptionsProvider
import com.google.android.gms.cast.framework.SessionProvider
import com.google.android.gms.cast.framework.media.CastMediaOptions
import com.google.android.gms.cast.framework.media.NotificationOptions
import com.tregz.tremenz.ui.MainActivity
import com.tregz.tremenz.R

@Suppress("unused")
class CastProvider : OptionsProvider {

    override fun getCastOptions(context: Context): CastOptions {
        // Get the receiver application ID from resources, fallback to default if needed
        val receiverAppId = try {
            val customId = context.getString(R.string.cast_id)
            if (customId.isNotEmpty()) {
                Log.d("CastProvider", "Using custom receiver ID: $customId")
                customId
            } else {
                Log.d("CastProvider", "Using default receiver ID")
                CastMediaControlIntent.DEFAULT_MEDIA_RECEIVER_APPLICATION_ID
            }
        } catch (e: Exception) {
            Log.w("CastProvider", "Failed to get custom receiver ID, using default", e)
            CastMediaControlIntent.DEFAULT_MEDIA_RECEIVER_APPLICATION_ID
        }

        val notificationOptions = NotificationOptions.Builder()
            .setTargetActivityClassName(MainActivity::class.java.name)
            .build()
            
        val mediaOptions = CastMediaOptions.Builder()
            .setNotificationOptions(notificationOptions)
            .setExpandedControllerActivityClassName(MainActivity::class.java.name)
            .build()

        return Builder()
            .setReceiverApplicationId(receiverAppId)
            .setCastMediaOptions(mediaOptions)
            .setEnableReconnectionService(true)
            .setResumeSavedSession(true)
            .setShowSystemOutputSwitcherOnCastIconClick(true)
            .build()
    }

    override fun getAdditionalSessionProviders(p0: Context): MutableList<SessionProvider>? = null
}