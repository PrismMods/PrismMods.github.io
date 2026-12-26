// Opens Celestine Client's own page in a web view of the app's size and saves each picture with the place of its texts.
// With "page" as the third argument: the pictures of the Celestine page, 960 by 600.
import AppKit
import WebKit

let web = URL(fileURLWithPath: CommandLine.arguments[1]), out = URL(fileURLWithPath: CommandLine.arguments[2])
let page = CommandLine.arguments.dropFirst(3).first == "page", wide: CGFloat = page ? 960 : 1000
// name, window height, what to do first
let shots: [(String, CGFloat, String)] = page ? [
    ("home", 600, "openTab('home')"),
    ("browse", 600, "openTab('browse')"),
    ("installed", 600, "openTab('installed')"),
    ("loader", 600, "openTab('loader')"),
] : [
    ("home", 620, "openTab('home')"),
    ("browse", 620, "openTab('browse')"),
    ("instances", 620, "openTab('adofai')"),
    ("loader", 860, "openTab('loader')"),
]
let texts = """
(() => { const o = [], w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const add = (s, r) => { if (s.trim() && r.width > 0 && r.height > 0) o.push([s.trim(), ...[r.x, r.y, r.width, r.height].map((v) => Math.round(v * 2))]); };
  for (let n; (n = w.nextNode());) { if (!n.parentElement.checkVisibility({ opacityProperty: true })) continue;
    const g = document.createRange(); g.selectNodeContents(n); add(n.data, g.getBoundingClientRect()); }
  for (const e of document.querySelectorAll('input,select')) if (e.checkVisibility()) add(e.placeholder || e.selectedOptions?.[0]?.text || '', e.getBoundingClientRect());
  return JSON.stringify({ size: [innerWidth * 2, innerHeight * 2], texts: o }); })()
"""

// A window that is never shown gets no animation frames, so nothing may wait for one.
let still = """
const media = matchMedia.bind(window);
window.matchMedia = (q) => q.includes('reduced-motion') ? { matches: true, addEventListener() {}, addListener() {} } : media(q);
window.requestAnimationFrame = (f) => setTimeout(() => f(performance.now()), 16);
window.cancelAnimationFrame = clearTimeout;
// The drawn crystals come out of a snapshot with false colours; without WebGL the page shows its pictures of them.
HTMLCanvasElement.prototype.getContext = () => null;
Object.defineProperty(document, 'hidden', { get: () => false });
Object.defineProperty(document, 'visibilityState', { get: () => 'visible' });
addEventListener('DOMContentLoaded', () => { const s = document.createElement('style');
  s.textContent = '*, *::before, *::after { animation: none !important; transition: none !important; }'; document.head.append(s); });
"""

@MainActor func run() async throws {
    let setup = WKWebViewConfiguration()
    setup.userContentController.addUserScript(WKUserScript(source: still, injectionTime: .atDocumentStart, forMainFrameOnly: true))
    let view = WKWebView(frame: NSRect(x: 0, y: 0, width: wide, height: shots[0].1), configuration: setup)
    view.appearance = NSAppearance(named: .darkAqua)
    let window = NSWindow(contentRect: view.frame, styleMask: [.borderless], backing: .buffered, defer: false)
    window.appearance = view.appearance
    window.contentView = view   // never shown: the page only needs a window to lay itself out in
    view.loadFileURL(URL(string: "?mock=celestine", relativeTo: web.appendingPathComponent("index.html"))!, allowingReadAccessTo: web)
    try await Task.sleep(for: .seconds(4))
    for (name, height, script) in shots {
        window.setContentSize(NSSize(width: wide, height: height))
        _ = try await view.evaluateJavaScript(script + "; document.activeElement?.blur(); 0")
        try await Task.sleep(for: .seconds(2))
        let c = WKSnapshotConfiguration()
        c.snapshotWidth = NSNumber(value: 2 * wide / (NSScreen.main?.backingScaleFactor ?? 1))
        let image = try await view.takeSnapshot(configuration: c)
        let png = NSBitmapImageRep(data: image.tiffRepresentation!)!.representation(using: .png, properties: [:])!
        try png.write(to: out.appendingPathComponent(name + ".png"))
        let json = try await view.evaluateJavaScript(texts) as! String
        try json.replacingOccurrences(of: "],[", with: "],\n[").write(to: out.appendingPathComponent(name + ".json"), atomically: true, encoding: .utf8)
        print(name, image.size)
    }
}

let app = NSApplication.shared
app.setActivationPolicy(.prohibited)   // no Dock icon, and the focus stays where it is
Task { @MainActor in
    do { try await run(); exit(0) } catch { print("failed:", error); exit(1) }
}
app.run()
