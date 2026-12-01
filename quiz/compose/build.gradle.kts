import org.gradle.api.file.DuplicatesStrategy
import org.gradle.api.tasks.AbstractCopyTask

plugins {
    alias(libs.plugins.androidMultiplatform)
    alias(libs.plugins.composeMultiplatform)
    alias(libs.plugins.composeCompiler)
    alias(libs.plugins.kotlinMultiplatform)
    alias(libs.plugins.kotlinSerialization)
    alias(libs.plugins.android.lint)
}

kotlin {

    android {
        namespace = "com.tregz.quiz.compose"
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

        withDeviceTest {
            instrumentationRunner = "androidx.test.runner.AndroidJUnitRunner"
        }

        packaging {
            resources {
                excludes += "/META-INF/{AL2.0,LGPL2.1}"
                merges += "META-INF/LICENSE.md"
                merges += "META-INF/LICENSE-notice.md"
            }
        }
    }

    js {
        browser()
        binaries.executable()
        nodejs {
            testTask {
                useMocha()
                environment("GEMINI_API_KEY", "GEMINI_API_KEY")
            }
        }
    }

    val xcfName = "QuizComposeKit"

    listOf(
        iosArm64(),
        iosSimulatorArm64()
    ).forEach { iosTarget ->
        iosTarget.binaries.framework {
            baseName = xcfName
        }
    }

    sourceSets {
        commonMain {
            dependencies {
                // Compose
                implementation(libs.compose.components.resources)
                implementation(libs.compose.foundation)
                implementation(libs.compose.material3)
                implementation(libs.compose.runtime)
                implementation(libs.compose.ui)
                implementation(libs.compose.uiToolingPreview)

                // Design
                implementation(projects.design)

                // Kotlin
                implementation(libs.kotlinx.coroutines.core)
                implementation(libs.kotlinx.serialization.json)
            }
        }

        commonTest {
            dependencies {
                implementation(libs.kotlin.test)
            }
        }

        androidMain {
            resources.srcDirs("src/commonMain/composeResources")
            dependencies {
                implementation(libs.compose.uiTooling)
            }
        }

        getByName("androidDeviceTest") {
            dependencies {
                implementation(libs.androidx.test.runner)
                implementation(libs.androidx.core)
                implementation(libs.androidx.junit)
            }
        }

        iosMain {
            dependencies {
            }
        }
    }
}

tasks.withType<AbstractCopyTask>().configureEach {
    duplicatesStrategy = DuplicatesStrategy.INCLUDE
}

val copyWebpackResources = tasks.register<Copy>("copyWebpackResources") {
    duplicatesStrategy = DuplicatesStrategy.INCLUDE
    from(layout.buildDirectory.dir("processedResources/js/main"))
    into(layout.buildDirectory.dir("kotlin-webpack/js/productionExecutable"))
}

tasks.named("jsBrowserProductionWebpack") {
    finalizedBy(copyWebpackResources)
}

tasks.named("jsBrowserDistribution") {
    dependsOn(copyWebpackResources)
}

compose.resources {
    publicResClass = true
    generateResClass = auto
}
