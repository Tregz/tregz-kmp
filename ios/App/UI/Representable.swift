//
//  TregzRepresentable.swift
//  Tregz
//
//  Created by Jerome Robbins on 2026-04-19.
//

import SwiftUI
import QuizSharedKit

struct Representable: UIViewControllerRepresentable {
    
    func makeUIViewController(context: Context) -> UIViewController {
        return RepresentableKt.composable()
    }

    func updateUIViewController(_ uiViewController: UIViewController, context: Context) {}
}
