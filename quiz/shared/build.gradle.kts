import org.gradle.api.file.DuplicatesStrategy
import org.gradle.api.tasks.AbstractCopyTask
import org.gradle.api.tasks.Copy
import org.jetbrains.kotlin.gradle.plugin.mpp.apple.XCFramework

plugins {
    alias(libs.plugins.androidMultiplatform)
    alias(libs.plugins.composeMultiplatform)
    alias(libs.plugins.composeCompiler)
    alias(libs.plugins.kotlinMultiplatform)
    alias(libs.plugins.kotlinSerialization)
    id("dev.mokkery") version "3.4.1"
}

kotlin {
    android {
        namespace = "com.tregz.quiz.shared"
        compileSdk = libs.versions.android.compileSdk.get().toInt()
        minSdk = libs.versions.android.minSdk.get().toInt()
        androidResources.enable = true

        withHostTest {
            isIncludeAndroidResources = true
        }

        withDeviceTest {
            instrumentationRunner = "androidx.test.runner.AndroidJUnitRunner"
            execution = "HOST"
        }

        packaging {
            resources {
                excludes += "/META-INF/{AL2.0,LGPL2.1}"
                merges += "META-INF/LICENSE.md"
                merges += "META-INF/LICENSE-notice.md"
            }
        }
    }

    val xcName = "QuizSharedKit"
    val xcFramework = XCFramework(xcName)

    listOf(
        iosArm64(),
        iosSimulatorArm64()
    ).forEach { iosTarget ->
        iosTarget.binaries.framework {
            baseName = xcName
            isStatic = true
            // When dynamic:
            // Linker options to satisfy the compiler when frameworks are missing at build time
            // These will be resolved at runtime by the main iOS app (managed by SPM)
//            linkerOpts("-F${project.rootDir}/ios/Frameworks")
//            linkerOpts("-undefined", "dynamic_lookup")
//            binaryOption("bundleId", "com.simaudio.$xcName")

            xcFramework.add(this)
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

        // In jsBrowserDevelopmentRun, Webpack will pack source in one file for fast "Hot Reload"
//        compilerOptions {
//            sourceMap.set(false)
//            sourceMapEmbedSources.set(JsSourceMapEmbedMode.SOURCE_MAP_SOURCE_CONTENT_NEVER)
//        }
        
        nodejs {
            testTask {
                useMocha()
                // Placeholder so the resolution path is exercised; not a real key.
                environment("GEMINI_API_KEY", "test-gemini-api-key")
            }
        }
    }

    sourceSets {
        // The web shell and static pages (index.html, privacy, delete-account, /coding/)
        // live in the repo-level shared/ folder, which is not a Gradle project.
        jsMain.get().resources.srcDir(rootProject.file("shared/src/webMain/resources"))

        commonMain.dependencies {
            implementation(projects.polyglot)
            implementation(projects.quiz.compose)

            // Compose
            implementation(libs.compose.components.resources)
            implementation(libs.compose.foundation)
            implementation(libs.compose.material3)
            implementation(libs.compose.runtime)
            implementation(libs.compose.ui)
            implementation(libs.compose.uiToolingPreview)

            // Firebase
            implementation(libs.firebase.analytics)
            implementation(libs.firebase.auth)
            implementation(libs.firebase.firestore)

            // Gemini
            implementation(libs.generativeai.kmp)

            // Kotlin
            implementation(libs.kotlinx.coroutines.core)
            implementation(libs.kotlinx.serialization.json)
            implementation(libs.ktor.client.core)
        }

        androidMain.dependencies {
            implementation(libs.compose.uiTooling)

            // Firebase
            implementation(libs.google.firebase.analytics)
            implementation(libs.google.firebase.auth)
            implementation(libs.google.firebase.crashlytics)
            implementation(libs.google.firebase.firestore)

            implementation(libs.dotenv.kotlin)

            // Credentials
            implementation(libs.androidx.credentials)
            implementation(libs.androidx.credentials.play.services.auth)
            implementation(libs.googleid)
        }

        commonTest.dependencies {
            implementation(libs.kotlin.test)
        }

        iosMain.dependencies {
            implementation(libs.firebase.crashlytics)
        }


        getByName("androidDeviceTest").dependencies {
            implementation(libs.androidx.test.core)
            implementation(libs.androidx.test.runner)
            implementation(libs.dotenv.kotlin)
            implementation(libs.kotlin.test)
        }

        getByName("androidHostTest") .dependencies {
            implementation(libs.mockk)
        }
    }
}

tasks.withType<AbstractCopyTask>().configureEach {
    duplicatesStrategy = DuplicatesStrategy.INCLUDE
}

// Copy all web resources (HTML, CSS, composeResources, Skiko) for Kotlin/JS production build.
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
