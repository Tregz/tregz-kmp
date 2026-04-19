////
////  Authentication.swift
////  App
////
////  Created by Jerome Robbins on 2026-04-11.
////
//import Foundation
//import Firebase
//import FirebaseAuth
//import GoogleSignIn
//import Shared
//
//class GoogleAuth : Google {
//    
//    @MainActor
//    func login() async throws {
//        // google sign in
//        guard let clientID = FirebaseApp.app()?.options.clientID else {
//            throw AuthenticationError.runtimeError("No Firebase clientID found")
//        }
//
//        // Create Google Sign In configuration object.
//        let config = GIDConfiguration(clientID: clientID)
//        GIDSignIn.sharedInstance.configuration = config
//        
//        //get rootView
//        let scene = UIApplication.shared.connectedScenes.first as? UIWindowScene
//        guard let rootViewController = scene?.windows.first?.rootViewController
//        else {
//            fatalError("There is no root view controller!")
//        }
//        
//        //google sign in authentication response
//        let result = try await GIDSignIn.sharedInstance.signIn(
//            withPresenting: rootViewController
//        )
//        let user = result.user
//        guard let idToken = user.idToken?.tokenString else {
//            throw AuthenticationError.runtimeError("Unexpected error occurred, please retry")
//        }
//        
//        //Firebase auth
//        let credential = GoogleAuthProvider.credential(
//            withIDToken: idToken, accessToken: user.accessToken.tokenString
//        )
//        try await Auth.auth().signIn(with: credential)
//    }
//    
//    func logout() async throws {
//        GIDSignIn.sharedInstance.signOut()
//        try Auth.auth().signOut()
//    }
//}
//
//enum AuthenticationError: Error {
//    case runtimeError(String)
//}
