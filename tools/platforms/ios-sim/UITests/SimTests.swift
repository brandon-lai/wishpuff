import XCTest

final class SimTests: XCTestCase {
  let out = ProcessInfo.processInfo.environment["WP_OUT"] ?? "/tmp/wp/sim"

  func shot(_ name: String) {
    let data = XCUIScreen.main.screenshot().pngRepresentation
    try? data.write(to: URL(fileURLWithPath: "\(out)/ui-\(name).png"))
  }

  // Safari on a plain-http LAN address: no secure context, so no
  // navigator.mediaDevices at all and no way to reach a microphone.
  func testSafariNoMic() throws {
    let safari = XCUIApplication(bundleIdentifier: "com.apple.mobilesafari")
    safari.activate()
    let start = safari.webViews.buttons["Start"]
    XCTAssertTrue(start.waitForExistence(timeout: 20))
    start.tap()
    sleep(3)
    shot("safari-nomic")
    let hold = safari.webViews.buttons["Hold to blow"]
    XCTAssertTrue(hold.waitForExistence(timeout: 10))
    hold.press(forDuration: 6)
    sleep(5)
    shot("safari-nomic-done")
  }

  func testInApp() throws {
    let app = XCUIApplication()
    app.launchEnvironment["WP_URL"] = "http://192.168.1.198:5395/cake?to=Ana&age=8"
    app.launch()
    sleep(8)
    shot("inapp-cake")
  }
}
