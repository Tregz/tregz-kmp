//
//  App.swift
//  Tregz
//
//  Created by Jerome Robbins on 2026-04-19.
//

import SwiftUI
import FirebaseCore
import QuizSharedKit

@main
struct Main: App {
    @UIApplicationDelegateAdaptor(Delegate.self) var delegate
    var body: some Scene {
        WindowGroup {
            Content()
        }
    }
}

class Delegate: NSObject, UIApplicationDelegate {
    
    func application(_ application: UIApplication,
        didFinishLaunchingWithOptions options: [UIApplication.LaunchOptionsKey : Any]? = nil
    ) -> Bool {
        // A clean checkout has no GoogleService-Info.plist: configure() would raise at launch.
        if Bundle.main.path(forResource: "GoogleService-Info", ofType: "plist") != nil {
            FirebaseApp.configure()
        } else {
            NSLog("GoogleService-Info.plist is missing; Firebase is disabled.")
        }
        Bridge.shared.google = GoogleAuth()
        return true
    }
}
