package com.tregz.tremenz.io.player

import android.media.MediaPlayer
import android.view.SurfaceHolder
class PlayerVideo : MediaPlayer(), SurfaceHolder.Callback {

    override fun surfaceCreated(p0: SurfaceHolder) {
        setDisplay(p0)
    }

    override fun surfaceChanged(p0: SurfaceHolder, p1: Int, p2: Int, p3: Int) {}

    override fun surfaceDestroyed(p0: SurfaceHolder) {
        setDisplay(null)
    }
}
