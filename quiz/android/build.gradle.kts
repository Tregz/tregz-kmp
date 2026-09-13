plugins {
    alias(libs.plugins.androidApplication)
    alias(libs.plugins.composeMultiplatform)
    alias(libs.plugins.composeCompiler)
    alias(libs.plugins.firebase.crashlytics)
    alias(libs.plugins.google.services)
    id("de.mannodermaus.android-junit")
}

kotlin {

    android {
        namespace = "com.tregz.quiz.android"
        compileSdk = libs.versions.android.compileSdk.get().toInt()

        defaultConfig {
            applicationId = "com.tregz.app"
            minSdk = libs.versions.android.minSdk.get().toInt()
            versionCode = 1
            versionName = "1.0"
            testInstrumentationRunner = "androidx.test.runner.AndroidJUnitRunner"
            testInstrumentationRunnerArguments["runnerBuilder"] =
                "de.mannodermaus.junit5.AndroidJUnit5Builder"
        }

        packaging {
            resources {
                excludes += "/META-INF/{AL2.0,LGPL2.1}"
            }
        }

        buildTypes {
            getByName("release") {
                isMinifyEnabled = false
            }
        }
    }

    dependencies {
        implementation(projects.quiz.shared)
        androidTestImplementation(projects.quiz.shared)
        androidTestImplementation(projects.quiz.compose)

        implementation(libs.androidx.activity.compose)
        implementation(libs.compose.uiToolingPreview)
        implementation(libs.compose.components.resources)
        implementation(libs.firebase.crashlytics)

        androidTestImplementation(libs.firebase.auth)
        androidTestImplementation(libs.android.test.core)
        androidTestImplementation(libs.junit.jupiter.api)
        androidTestImplementation(libs.kotlinx.coroutines.test)
        androidTestImplementation(libs.mockk.android)
        androidTestRuntimeOnly(libs.android.test.runner)
    }
}
