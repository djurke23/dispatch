import UIKit
import Capacitor

/// The game fills the whole screen: no clock or battery, and a swipe from an edge
/// has to be made twice, so nobody leaves a shift by accident.
class GameViewController: CAPBridgeViewController {
    override var prefersStatusBarHidden: Bool { true }
    override var preferredScreenEdgesDeferringSystemGestures: UIRectEdge { .all }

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
