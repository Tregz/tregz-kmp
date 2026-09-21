package com.tregz.tremenz.io.model

import java.util.Calendar

actual fun currentLocalHour(): Int = Calendar.getInstance().get(Calendar.HOUR_OF_DAY)
