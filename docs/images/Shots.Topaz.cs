using System;
using System.Collections;
using System.IO;
using UnityEngine;
using UnityEngine.UIElements;

public sealed partial class Bench
{
    static void TopazUp()
    {
        string data = Path.Combine(Application.temporaryCachePath, "Mods/Topaz");
        if (Directory.Exists(data)) Directory.Delete(data, true);
        Directory.CreateDirectory(data);
        var host = Call(T("Topaz", "PrismLib.Bootstrap.PrismModHost"), "Umm", "Topaz", Env("DOCS_VERSION"), data);
        Set(host, "Log", (Action<string>)(m => Debug.Log("[topaz] " + m)));
        Set(host, "Warning", (Action<string>)(m => Debug.Log("[topaz] " + m)));
        var main = T("Topaz", "Topaz.MainClass");
        Call(main, "Setup", host);
        var settings = Get(main, "Settings");
        Call(T("Topaz", "Topaz.UI.UICore"), "Initialize", settings, (Action)(() => { }), null);
    }

    IEnumerator Topaz()
    {
        TopazUp();
        var menu = T("Topaz", "Topaz.UI.Menu.TopazMenu");
        var shell = Get(menu, "Shell");
        Func<VisualElement> window = () => (VisualElement)Get(Get(shell, "Window"), "Root");

        Call(menu, "ToggleHub");
        yield return Shot("hub", () => (VisualElement)Get(Get(Get(menu, "_hub"), "_window"), "Root"));
        Call(menu, "ToggleHub");

        Call(menu, "Open", "overlay.stats");
        yield return Shot("menu", window);
        Call(shell, "Go", "keyviewer");
        yield return Shot("key-viewer", window);
        Click("Edit hand preset");
        yield return Shot("preset", window);
        Call(shell, "Go", "updates");
        yield return Shot("updates", window);
        Call(shell, "Hide");

        var choice = T("Topaz", "Topaz.UI.OffsetCard+Choice");
        Func<string, string, bool, object> make = (label, change, main_) =>
        {
            var c = Activator.CreateInstance(choice);
            Set(c, "Label", label); Set(c, "Change", change); Set(c, "Main", main_); Set(c, "Click", (Action)(() => { }));
            return c;
        };
        Func<object[], Array> list = cs => { var a = Array.CreateInstance(choice, cs.Length); cs.CopyTo(a, 0); return a; };
        var card = T("Topaz", "Topaz.UI.OffsetCard");
        Func<VisualElement> cardRoot = () => (VisualElement)Get(card, "_card");
        Call(card, "Show", "Your hits are 12 ms late", list(new[] { make("Ignore", null, false), make("Fix offset", null, true) }));
        yield return Shot("offset", cardRoot, 8f);
        Call(card, "Show", "Where should the offset change?", list(new[] { make("All levels (game setting)", "0 → 12 ms", false), make("This level only", "0 → +12 ms", false), make("Cancel", null, false) }));
        yield return Shot("offset-target", cardRoot, 8f);
    }
}
