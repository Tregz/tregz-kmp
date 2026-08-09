package com.tregz.tremenz.io.cast

import com.tregz.tremenz.er.DataModels

interface CastView {
    fun onChromecast(data: DataModels.Media, duration: Long, time: Long, auto: Boolean): Boolean
}