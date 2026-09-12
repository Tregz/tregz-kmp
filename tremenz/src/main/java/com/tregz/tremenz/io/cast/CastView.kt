package com.tregz.tremenz.io.cast

import com.tregz.tremenz.io.model.ModelData

interface CastView {
    fun onChromecast(data: ModelData.Media, duration: Long, time: Long, auto: Boolean): Boolean
}