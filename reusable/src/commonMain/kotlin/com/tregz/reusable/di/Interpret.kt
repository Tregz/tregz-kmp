package com.tregz.reusable.di

import com.tregz.reusable.er.Strings

interface Interpret {

    suspend fun retrieve() : Strings?
    suspend fun upload(data: Strings)
}