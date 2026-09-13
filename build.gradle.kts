buildscript {
    dependencies {
        classpath(libs.android.junit5)
    }
}

plugins {
    // this is necessary to avoid the plugins to be loaded multiple times in each subproject
    alias(libs.plugins.androidApplication) apply false
    alias(libs.plugins.androidMultiplatform) apply false
    alias(libs.plugins.composeMultiplatform) apply false
    alias(libs.plugins.composeCompiler) apply false
    alias(libs.plugins.firebase.crashlytics) apply false
    alias(libs.plugins.google.services) apply false
    alias(libs.plugins.kotlinMultiplatform) apply false
    alias(libs.plugins.android.lint) apply false
    //id("org.gradle.toolchains.foojay-resolver-convention") version "1.0.0"
}