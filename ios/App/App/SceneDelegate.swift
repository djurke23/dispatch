import UIKit
import Capacitor
import WebKit

/// The game fills the whole screen: no clock or battery, and a swipe from an edge
/// has to be made twice, so nobody leaves a shift by accident.
class GameViewController: CAPBridgeViewController {
    override var prefersStatusBarHidden: Bool { true }
    override var preferredScreenEdgesDeferringSystemGestures: UIRectEdge { .all }

    override func webViewConfiguration(for instanceConfiguration: InstanceConfiguration) -> WKWebViewConfiguration {
        let config = super.webViewConfiguration(for: instanceConfiguration)
        #if DEBUG
        allowFullRefreshRate(config.preferences)
        #endif
        return config
    }

    #if DEBUG
    /// WebKit holds pages near 60 frames a second, even on a 120 Hz screen, and has no public switch for it.
    /// This one is private, so it stays out of release builds: the App Store would reject it.
    private func allowFullRefreshRate(_ preferences: WKPreferences) {
        let list = NSSelectorFromString("_features"), change = NSSelectorFromString("_setEnabled:forFeature:")
        let type = WKPreferences.self as AnyObject
        guard type.responds(to: list), preferences.responds(to: change),
              let features = type.perform(list)?.takeUnretainedValue() as? [NSObject],
              let method = preferences.method(for: change) else { return }
        typealias Change = @convention(c) (NSObject, Selector, Bool, NSObject) -> Void
        let set = unsafeBitCast(method, to: Change.self)
        for feature in features where feature.responds(to: NSSelectorFromString("key")) {
            if feature.value(forKey: "key") as? String == "PreferPageRenderingUpdatesNear60FPSEnabled" {
                set(preferences, change, false, feature)
            }
        }
    }
    #endif

    override func capacitorDidLoad() {
        super.capacitorDidLoad()
        webView?.scrollView.isScrollEnabled = false
        webView?.allowsLinkPreview = false
        webView?.allowsBackForwardNavigationGestures = false
    }
}

class SceneDelegate: UIResponder, UIWindowSceneDelegate {
    var window: UIWindow?

    func scene(_ scene: UIScene, willConnectTo session: UISceneSession, options connectionOptions: UIScene.ConnectionOptions) {
        guard let windowScene = scene as? UIWindowScene else { return }

        window = UIWindow(windowScene: windowScene)
        let bridge = GameViewController()
        window?.rootViewController = bridge
        window?.makeKeyAndVisible()
        coverWhileLoading(bridge)

        SceneDelegateProxy.shared.scene(scene, willConnectTo: session, options: connectionOptions)
    }

    /// Keeps the launch screen up until the page has loaded, so the logo never blinks out.
    private func coverWhileLoading(_ bridge: CAPBridgeViewController) {
        guard let window, let cover = UIStoryboard(name: "LaunchScreen", bundle: nil).instantiateInitialViewController()?.view else { return }
        cover.frame = window.bounds
        cover.autoresizingMask = [.flexibleWidth, .flexibleHeight]
        window.addSubview(cover)
        let start = Date()
        Timer.scheduledTimer(withTimeInterval: 0.1, repeats: true) { timer in
            let web = bridge.webView
            let ready = web?.url != nil && web?.isLoading == false
            guard ready || Date().timeIntervalSince(start) > 8 else { return }
            timer.invalidate()
            UIView.animate(withDuration: 0.3, animations: { cover.alpha = 0 }, completion: { _ in cover.removeFromSuperview() })
        }
    }

    func scene(_ scene: UIScene, openURLContexts URLContexts: Set<UIOpenURLContext>) {
        SceneDelegateProxy.shared.scene(scene, openURLContexts: URLContexts)
    }

    func scene(_ scene: UIScene, continue userActivity: NSUserActivity) {
        SceneDelegateProxy.shared.scene(scene, continue: userActivity)
    }
}
