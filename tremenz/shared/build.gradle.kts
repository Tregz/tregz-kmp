import org.gradle.api.file.DuplicatesStrategy
import org.gradle.api.tasks.AbstractCopyTask
import org.gradle.api.tasks.Copy

plugins {
    alias(libs.plugins.androidMultiplatform)
    alias(libs.plugins.composeMultiplatform)
    alias(libs.plugins.composeCompiler)
    alias(libs.plugins.kotlinMultiplatform)
    alias(libs.plugins.kotlinSerialization)
}

kotlin {
    jvmToolchain(17)

    android {
        namespace = "com.tregz.tremenz"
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

    js {
        browser()
        binaries.executable()
    }

    sourceSets {
        commonMain.dependencies {
            implementation(projects.design)
            implementation(projects.polyglot)
            implementation(libs.compose.runtime)
            implementation(libs.compose.foundation)
            implementation(libs.compose.material3)
            implementation(libs.compose.ui)
            implementation(libs.compose.uiBackhandler)
            implementation(libs.compose.uiToolingPreview)
            implementation(libs.compose.components.resources)
            implementation(libs.kotlinx.coroutines.core)
            implementation(libs.kotlinx.serialization.json)
        }

        androidMain.dependencies {
            implementation(project.dependencies.platform(libs.androidx.compose.bom))
            implementation(libs.androidx.activity.compose)
            implementation(libs.androidx.appcompat)
            implementation(libs.androidx.compose.material3)
            implementation(libs.androidx.compose.material3.adaptive.navigation.suite)
            implementation(libs.androidx.compose.material.icons.core)
            implementation(libs.androidx.compose.material.icons.extended)
            implementation(libs.androidx.compose.runtime.livedata)
            implementation(libs.androidx.compose.ui)
            implementation(libs.androidx.compose.ui.graphics)
            implementation(libs.androidx.compose.ui.tooling.preview)
            implementation(libs.compose.uiTooling)
            implementation(libs.androidx.core.ktx)
            implementation(libs.androidx.lifecycle.runtime.ktx)

            // Firebase
            implementation(libs.google.firebase.analytics)
            implementation(libs.google.firebase.auth)
            implementation(libs.google.firebase.firestore)
            implementation(libs.google.firebase.functions)
            implementation(libs.google.firebase.messaging)
            implementation(libs.google.firebase.storage)

            // Media
            implementation(libs.coil.compose)
            implementation(libs.coil.network)

            // Cast
            implementation(libs.google.play.services.cast.framework)
            implementation(libs.androidx.mediarouter)
        }

        getByName("androidHostTest").dependencies {
            implementation(libs.junit)
        }
    }
}

compose.resources {
    publicResClass = true
    generateResClass = auto
}

tasks.withType<AbstractCopyTask>().configureEach {
    duplicatesStrategy = DuplicatesStrategy.INCLUDE
}

val copyWebpackResources = tasks.register<Copy>("copyWebpackResources") {
    description = "Copy webpack resources"
    from(layout.buildDirectory.dir("processedResources/js/main"))
    into(layout.buildDirectory.dir("kotlin-webpack/js/productionExecutable"))
}

tasks.named("jsBrowserProductionWebpack") {
    finalizedBy(copyWebpackResources)
}

tasks.named("jsBrowserDistribution") {
    dependsOn(copyWebpackResources)
}
