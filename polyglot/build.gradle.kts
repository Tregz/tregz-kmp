plugins {
    alias(libs.plugins.androidMultiplatform)
    alias(libs.plugins.kotlinMultiplatform)
    alias(libs.plugins.kotlinSerialization)
    alias(libs.plugins.android.lint)
}

kotlin {
    android {
        namespace = "com.tregz.polyglot"
        compileSdk {
            version = release(37) {
                minorApiLevel = 1
            }
        }
        minSdk = 26
        androidResources.enable = true

        withHostTest {
            isIncludeAndroidResources = true
        }
    }

    listOf(
        iosArm64(),
        iosSimulatorArm64()
    )

    js {
        browser()
        nodejs()
    }

    sourceSets {
        commonMain.dependencies {
            implementation(libs.kotlinx.coroutines.core)
            implementation(libs.kotlinx.serialization.json)
            implementation(libs.generativeai.kmp)
            implementation(libs.firebase.auth)
            implementation(libs.firebase.firestore)
            implementation(libs.ktor.client.core)
        }

        androidMain.dependencies {
            implementation(libs.dotenv.kotlin)
        }

        commonTest.dependencies {
            implementation(libs.kotlin.test)
            implementation(libs.kotlinx.coroutines.test)
        }
    }
}
