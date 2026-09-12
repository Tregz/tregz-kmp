package com.tregz.tremenz.io.build

interface BuildProvider {
    fun getSdkVersion(): Int
}