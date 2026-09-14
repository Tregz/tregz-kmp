plugins {
    alias(libs.plugins.androidApplication)
    alias(libs.plugins.composeCompiler)
    alias(libs.plugins.google.services)
}

kotlin {
    jvmToolchain(17)
    android {
        namespace = "com.tregz.tremenz"
        compileSdk = 37

        defaultConfig {
            applicationId = "com.tregz.tremenz.android"
            minSdk = 26
            targetSdk = 37
            versionCode = 1
            versionName = "1.1.1"

            testInstrumentationRunner = "androidx.test.runner.AndroidJUnitRunner"
        }

        buildTypes {
            release {
                optimization {
                    enable = false
                }
            }
        }
        compileOptions {
            sourceCompatibility = JavaVersion.VERSION_17
            targetCompatibility = JavaVersion.VERSION_17
        }
        buildFeatures {
            compose = true
        }
    }
    dependencies {
        implementation(platform(libs.androidx.compose.bom))
        implementation(libs.androidx.activity.compose)
        implementation(libs.androidx.appcompat)
        implementation(libs.androidx.compose.material3)
        implementation(libs.androidx.compose.material3.adaptive.navigation.suite)
        implementation(libs.androidx.compose.material.icons.extended)
        implementation(libs.androidx.compose.ui)
        implementation(libs.androidx.compose.ui.graphics)
        implementation(libs.androidx.compose.ui.tooling.preview)
        implementation(libs.androidx.core.ktx)
        implementation(libs.androidx.lifecycle.runtime.ktx)
        implementation(libs.androidx.compose.runtime.livedata)

        // Firebase
        implementation(libs.google.firebase.analytics)
        implementation(libs.google.firebase.auth)
        implementation(libs.google.firebase.firestore)
        implementation(libs.google.firebase.storage)
        implementation(libs.google.firebase.messaging)
        implementation(libs.firebase.appcheck.debug)

        // Cast & Media
        implementation(libs.google.play.services.cast.framework)
        implementation(libs.androidx.mediarouter)
        implementation(libs.coil.compose)
        implementation(libs.coil.network)
        implementation(libs.androidx.compose.material.icons.core)

        testImplementation(libs.junit)
        testImplementation("org.json:json:20240303")
        androidTestImplementation(platform(libs.androidx.compose.bom))
        androidTestImplementation(libs.androidx.compose.ui.test.junit4)
        androidTestImplementation(libs.androidx.espresso.core)
        androidTestImplementation(libs.androidx.junit)
        debugImplementation(libs.androidx.compose.ui.test.manifest)
        debugImplementation(libs.androidx.compose.ui.tooling)
    }
}