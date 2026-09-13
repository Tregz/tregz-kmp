package com.tregz.quiz.shared.di

/**
 * Public client identifiers for the tregz-web Firebase project.
 *
 * These are not secrets. Google publishes them in google-services.json, GoogleService-Info.plist
 * and every web bundle, and they are safe to commit. What protects the backing data is Firestore
 * Security Rules (see firestore.rules) and App Check — not the confidentiality of these strings.
 *
 * Real secrets go through [Secrets] instead.
 */
object Config {

    const val OAUTH_CLIENT_ID =
        "601275890536-qgjmd5eeptp8mfkkfj7567rv3ja458e2.apps.googleusercontent.com"

    /** Web SDK config — mirrors android/src/google-services.json and ios/App/GoogleService-Info.plist. */
    object Web {
        const val API_KEY = "AIzaSyBCXLr5NA63YrYBVXeppvdOP5ubmg13wbY"
        const val AUTH_DOMAIN = "tregz-web.firebaseapp.com"
        const val PROJECT_ID = "tregz-web"
        const val STORAGE_BUCKET = "tregz-web.appspot.com"
        const val MESSAGING_SENDER_ID = "601275890536"
        const val APP_ID = "1:601275890536:web:60764bf061be93fd15b4dd"
        const val MEASUREMENT_ID = "G-FH6TGREMEB"
    }
}
