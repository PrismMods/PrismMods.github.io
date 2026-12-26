using System;
using System.Collections;
using System.Linq;
using UnityEngine;
using UnityEngine.UIElements;

// The windows every Prism mod shares, opened as Topaz opens them.
public sealed partial class Bench
{
    IEnumerator PrismLib()
    {
        TopazUp();
        var bridge = T("Topaz", "Topaz.PrismBridge");
        Call(bridge, "Wire", "1.5.0");   // without the bootstrap, which would look for a game folder
        Set(bridge, "Available", true);
        Func<string, VisualElement> window = title => Roots().Select(r => r.Query<TextElement>().ToList().FirstOrDefault(t => t.text == title && Seen(t))).First(t => t != null);

        Call(bridge, "ToggleSettings");
        yield return Settle;
        Roots().SelectMany(r => r.Query<Label>().ToList()).First(l => l.text.StartsWith("PrismLib ")).text = "PrismLib " + Env("DOCS_VERSION");   // the release's, not the checkout's
        yield return Shot("settings", () => Frame(window("Prism · Settings")));
        Call(bridge, "ToggleSettings");

        var suite = Activator.CreateInstance(Type.GetType("MyModSuite", true));   // by name: only this mod's run compiles it
        var shell = Activator.CreateInstance(T("PrismLib.UI", "PrismLib.UI.Toolkit.SuiteShell"), suite);
        Set(suite, "Shell", shell);
        Call(shell, "Open", "overlay.Appearance");
        yield return Shot("suite-shell", () => (VisualElement)Get(Get(shell, "Window"), "Root"));
        Call(shell, "Hide");

        var tab = T("PrismLib.UI", "PrismLib.UI.Toolkit.DebugTab");
        Func<string, string[], object> make = (name, lines) =>
        {
            var d = Activator.CreateInstance(tab);
            Set(d, "Name", name); Set(d, "Lines", (Func<System.Collections.Generic.IEnumerable<string>>)(() => lines));
            Set(d, "Path", "Mods/MyMod/MyMod.log"); Set(d, "Clear", (Action)(() => { }));
            return d;
        };
        Func<System.Collections.Generic.IEnumerable<object>> tabs = () => new[]
        {
            make("MyMod · log", new[] { "12:04:31 MyMod 1.0.0 loaded", "12:04:31 Settings read: 14 values", "12:04:33 [dbg] Font atlas built in 6 ms",
                "12:05:10 Level opened: 212 tiles", "12:05:12 [dbg] Overlay rebuilt", "12:05:48 Death at 63.2%", "12:05:49 [dbg] Hit offsets: 134 kept",
                "12:06:20 Level cleared, 98.41%", "12:06:21 Settings saved" }),
            make("MyMod · state", new[] { "tile: 0" }), make("Topaz · log", new[] { "Topaz loaded" }), make("Prism · patches", new[] { "none" }),
        };
        // The panel wants its own tab type.
        var list = (IEnumerable)typeof(Enumerable).GetMethod("ToArray").MakeGenericMethod(tab).Invoke(null, new object[] { typeof(Enumerable).GetMethod("Cast").MakeGenericMethod(tab).Invoke(null, new object[] { tabs() }) });
        var get = typeof(Bench).GetMethod("Always", Any).MakeGenericMethod(typeof(System.Collections.Generic.IEnumerable<>).MakeGenericType(tab)).Invoke(null, new object[] { list });
        var theme = (IDisposable)Call(bridge, "UseOwnTheme");
        var panel = Activator.CreateInstance(T("PrismLib.UI", "PrismLib.UI.Toolkit.DebugPanel"), "Prism · Debug", get, null);
        theme.Dispose();
        Set(panel, "Visible", true);
        Call(panel, "Refresh");
        yield return Settle;
        Frame(window("Prism · Debug")).style.height = 520f;
        yield return Shot("debug", () => Frame(window("Prism · Debug")));
        Set(panel, "Visible", false);

        var toast = Activator.CreateInstance(T("PrismLib.UI", "PrismLib.UI.Toast"), "MyMod", null);
        var content = Activator.CreateInstance(T("PrismLib.UI", "PrismLib.UI.ToastContent"));
        Set(content, "Key", "avail:1.2.0"); Set(content, "Title", "Update available: 1.2.0"); Set(content, "Hint", "Click to update");
        Set(content, "OnClick", (Action)(() => { }));
        Set(toast, "_hovered", true);   // the close button shows only under the pointer
        Call(toast, "Set", content);
        for (float end = Time.realtimeSinceStartup + 2f; Time.realtimeSinceStartup < end;) { Call(toast, "Tick"); yield return null; }
        yield return ShotCanvas("toast", () => (RectTransform)Get(toast, "_card"), 8f);
    }

    static Func<TItem> Always<TItem>(TItem value) => () => value;

    // The window a title belongs to: the outermost element that does not fill the screen.
    static VisualElement Frame(VisualElement e)
    {
        float all = e.panel.visualTree.worldBound.width;
        while (e.parent != null && e.parent.worldBound.width < all * 0.95f) e = e.parent;
        return e;
    }
}
