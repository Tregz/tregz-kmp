---
name: firebase-appcheck-and-storage-troubleshooting
description: Instructions for diagnosing and fixing Firebase Storage 412 Service Account errors and setting up App Check Debug Provider in Android Kotlin / Compose projects.
---

# Firebase Storage & App Check Troubleshooting Skill

## 1. Firebase Storage HTTP 412 Precondition Failed Error

### Symptoms
Logcat output:
```text
StorageException: { "error": { "code": 412, "message": "A required service account is missing necessary permissions. Please resolve by visiting the Storage page of the Firebase Console..." } }
```

### Cause
When migrating an existing project or creating a new Firebase project, the default Cloud Storage Service Account (e.g., `service-<PROJECT_NUMBER>@gcp-sa-firebasestorage.iam.gserviceaccount.com` or `firebase-storage@appspot.gserviceaccount.com`) lacks proper IAM roles or bucket linking in Google Cloud IAM.

### Resolution Steps
1. Open the [Firebase Console](https://console.firebase.google.com/).
2. Select the target Firebase project.
3. Navigate to **Build > Storage**.
4. Go to **Settings** and re-link the Storage bucket to synchronize GCP default service account permissions.
5. Wait 2-5 minutes for IAM permission updates to propagate across regional servers.

---

## 2. Debug App Check Provider Setup in Android (Kotlin / Compose)

### Symptoms
Logcat output:
```text
StorageUtil: Error getting App Check token; using placeholder token instead. Error: com.google.firebase.FirebaseException: No AppCheckProvider installed.
```

### Resolution Steps

#### Step 1: Add Dependency
Add the App Check Debug library to your `build.gradle.kts` (or `build.gradle`):

```kotlin
// build.gradle.kts
dependencies {
    implementation(libs.firebase.appcheck.debug)
    // Or direct dependency:
    // implementation("com.google.firebase:firebase-appcheck-debug")
}
```

#### Step 2: Initialize App Check Debug Provider
In `MainActivity.onCreate()` or `Application.onCreate()`, initialize the `DebugAppCheckProviderFactory` **before** any Firebase service initialization (`Firebase.auth`, `Firebase.firestore`, `Firebase.storage`):

```kotlin
import com.google.firebase.appcheck.FirebaseAppCheck
import com.google.firebase.appcheck.debug.DebugAppCheckProviderFactory

override fun onCreate(savedInstanceState: Bundle?) {
    super.onCreate(savedInstanceState)

    if (BuildConfig.DEBUG) {
        val firebaseAppCheck = FirebaseAppCheck.getInstance()
        firebaseAppCheck.installAppCheckProviderFactory(
            DebugAppCheckProviderFactory.getInstance()
        )
    }

    // Initialize Firebase services after App Check configuration
    dbAuth = Firebase.auth
}
```

---

## 3. Firestore Coroutines & Server Refresh Pattern

### Coroutine `await()` Integration
Avoid nested callback listeners (`addOnSuccessListener`) by using `kotlinx.coroutines.tasks.await()`:

```kotlin
import kotlinx.coroutines.tasks.await
import com.google.firebase.firestore.Source

suspend fun fetchDocumentList(path: String) {
    try {
        val snapshot = Firebase.firestore.collection(path).get().await()
        for (document in snapshot) {
            // Force fetch nested subcollection directly from server
            val subSnapshot = document.reference
                .collection("list")
                .get(Source.SERVER)
                .await()
        }
    } catch (e: Exception) {
        Log.e("Firestore", "Error fetching data", e)
    }
}
```
