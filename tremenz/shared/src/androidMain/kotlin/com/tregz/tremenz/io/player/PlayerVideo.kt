package com.tregz.tremenz.io.player

import android.media.MediaPlayer
import android.view.SurfaceHolder
import android.widget.MediaController

class PlayerVideo : MediaPlayer(), MediaController.MediaPlayerControl, SurfaceHolder.Callback {
    override fun getBufferPercentage(): Int = 0
    override fun canPause(): Boolean = true
    override fun canSeekBackward(): Boolean = true
    override fun canSeekForward(): Boolean = true

    override fun surfaceCreated(p0: SurfaceHolder) {
        setDisplay(p0)
    }

    override fun surfaceChanged(p0: SurfaceHolder, p1: Int, p2: Int, p3: Int) {}

    override fun surfaceDestroyed(p0: SurfaceHolder) {
        setDisplay(null)
    }
}
