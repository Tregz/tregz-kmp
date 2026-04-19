//
//  TregzRepresentable.swift
//  Tregz
//
//  Created by Jerome Robbins on 2026-04-19.
//

import SwiftUI
import ComposeKit

struct Lightweight: UIViewControllerRepresentable {
    
    func makeUIViewController(context: Context) -> UIViewController {
        return LightweightKt.composable()
    }

    func updateUIViewController(_ uiViewController: UIViewController, context: Context) {}
}

#Preview {
    Lightweight()
}
