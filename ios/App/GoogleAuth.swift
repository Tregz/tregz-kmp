//
//  Authentication.swift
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
        
        // Get rootView
        let scene = UIApplication.shared.connectedScenes.first as? UIWindowScene
        guard let root = scene?.windows.first?.rootViewController
        else {
            fatalError("There is no root view controller!")
        }
        
        // Google sign in authentication response
        let result = try await GIDSignIn.sharedInstance.signIn(withPresenting: root)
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
