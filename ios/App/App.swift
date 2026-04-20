//
//  TregzApp.swift
//  Tregz
//
//  Created by Jerome Robbins on 2026-04-19.
//

import SwiftUI
import FirebaseCore
import SharedKit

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
        FirebaseApp.configure()
        // TODO Bridge.shared.google = GoogleAuth()
        return true
    }
}
