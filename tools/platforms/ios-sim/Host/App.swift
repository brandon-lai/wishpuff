import SwiftUI
import WebKit

// A bare in-app browser: a WKWebView with no "Safari/" in its user agent and
// no microphone usage string, like a social app's link preview.
struct Web: UIViewRepresentable {
  let url: URL
  func makeUIView(context: Context) -> WKWebView {
    let v = WKWebView(frame: .zero, configuration: WKWebViewConfiguration())
    v.load(URLRequest(url: url))
    return v
  }
  func updateUIView(_ v: WKWebView, context: Context) {}
}

@main
struct HostApp: App {
  var body: some Scene {
    WindowGroup {
      Web(url: URL(string: ProcessInfo.processInfo.environment["WP_URL"] ?? "http://192.168.1.198:5395/cake?to=Ana&age=8")!)
        .ignoresSafeArea()
    }
  }
}
