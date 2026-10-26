//
//  GoogleAuth.swift
//  App
//
//  Created by Jerome Robbins on 2026-04-11.
//
import Foundation
import Firebase
import FirebaseAuth
import GoogleSignIn
import QuizSharedKit

class GoogleAuth : Google {
    
    @MainActor
    func login() async throws -> Token? {
        guard let clientID = FirebaseApp.app()?.options.clientID else {
            throw AuthenticationError.runtimeError("No Firebase clientID found")
        }

        // Create Google Sign In configuration object.
        let config = GIDConfiguration(clientID: clientID)
        GIDSignIn.sharedInstance.configuration = config
        
        // Presenter: root view controller of the foreground-active scene's key window.
        let scenes = UIApplication.shared.connectedScenes.compactMap { $0 as? UIWindowScene }
        let scene = scenes.first(where: { $0.activationState == .foregroundActive }) ?? scenes.first
        let window = scene?.windows.first(where: { $0.isKeyWindow }) ?? scene?.windows.first
        guard let root = window?.rootViewController else {
            throw AuthenticationError.runtimeError("There is no root view controller")
        }

        // Google sign in authentication response
        let result: GIDSignInResult
        do {
            result = try await GIDSignIn.sharedInstance.signIn(withPresenting: root)
        } catch let error as NSError
            where error.domain == kGIDSignInErrorDomain && error.code == GIDSignInError.canceled.rawValue {
            // The user closed the Google sheet: not an error.
            return nil
        }
        let user = result.user
        guard let id = user.idToken?.tokenString else {
            throw AuthenticationError.runtimeError("Unexpected error occurred, please retry")
        }

        return Token(id: id, access: user.accessToken.tokenString)
    }

    @MainActor
    func logout() async throws {
        GIDSignIn.sharedInstance.signOut()
    }
}

enum AuthenticationError: Error {
    case runtimeError(String)
}
