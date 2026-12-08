import SwiftUI

@main
struct ExameConscienciaApp: App {
    var body: some Scene {
        WindowGroup {
            ZStack {
                Color(red: 122/255, green: 28/255, blue: 36/255).ignoresSafeArea()
                WebView()
            }
        }
    }
}
