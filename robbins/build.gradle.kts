plugins {
    alias(libs.plugins.kotlinMultiplatform)
    alias(libs.plugins.androidMultiplatform)
    alias(libs.plugins.android.lint)
    alias(libs.plugins.composeMultiplatform)
    alias(libs.plugins.composeCompiler)
}

kotlin {

    android {
        namespace = "com.tregz.robbins"
        compileSdk {
            version = release(36) {
                minorApiLevel = 1
            }
        }
        minSdk = 26

    }

    val xcfName = "RobbinsKit"
    iosArm64 {
        binaries.framework {
            baseName = xcfName
        }
    }

    iosSimulatorArm64 {
        binaries.framework {
            baseName = xcfName
        }
    }

    js {
        browser {
            testTask {
                useKarma {
                    useSafari()
                }
            }
        }
        binaries.executable()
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

                // Firebase
                implementation(libs.firebase.analytics)
            }
        }


    }
}

// Copy all web resources (HTML, CSS, composeResources, Skiko) for Kotlin/JS production build.
val copyWebpackResources = tasks.register<Copy>("copyWebpackResources") {
    from(layout.buildDirectory.dir("processedResources/js/main"))
    into(layout.buildDirectory.dir("kotlin-webpack/js/productionExecutable"))
}

tasks.named("jsBrowserProductionWebpack") {
    finalizedBy(copyWebpackResources)
}

// jsBrowserDistribution reads the same folder, so it has to wait for the resource copy.
tasks.named<Sync>("jsBrowserDistribution") {
    dependsOn(copyWebpackResources)
    // composeResources arrive from both the webpack output and the resource copy; they are identical.
    duplicatesStrategy = DuplicatesStrategy.INCLUDE
}

compose.resources {
    publicResClass = true
    generateResClass = auto
}
