// Draws the mods' own menus for the documentation, outside the game: the built mod DLL is loaded into Play mode, its
// menu is opened and each window is drawn into a texture. render.sh puts this file into a Unity project of its own.
// Beside each picture goes a .json with the place of every text in it, which callouts.py uses to place the numbers.
using System;
using System.Collections;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Reflection;
using System.Text;
using UnityEngine;
using UnityEngine.UIElements;

public sealed partial class Bench : MonoBehaviour
{
    const BindingFlags Any = BindingFlags.Public | BindingFlags.NonPublic | BindingFlags.Static | BindingFlags.Instance | BindingFlags.FlattenHierarchy;
    const int Sharp = 2;   // pictures are drawn at twice the size the game shows a window in
    static string Env(string n) => Environment.GetEnvironmentVariable(n);
    static string Out => Env("DOCS_OUT");
    static string Mod => Env("DOCS_MOD");
    static string[] Libs => Env("DOCS_LIBS").Split(':');

#if UNITY_EDITOR
    public static void Run() => UnityEditor.EditorApplication.EnterPlaymode();
#endif

    [RuntimeInitializeOnLoadMethod(RuntimeInitializeLoadType.AfterSceneLoad)]
    static void Boot()
    {
        if (string.IsNullOrEmpty(Mod)) return;
        AppDomain.CurrentDomain.AssemblyResolve += (_, a) =>
        {
            string name = new AssemblyName(a.Name).Name;
            return AppDomain.CurrentDomain.GetAssemblies().FirstOrDefault(x => x.GetName().Name == name) ?? Load(name);
        };
        new GameObject("Bench").AddComponent<Bench>();
    }

    static Assembly Load(string name)
        => Libs.Select(d => Path.Combine(d, name + ".dll")).Where(File.Exists).Select(Assembly.LoadFrom).FirstOrDefault();

    IEnumerator Start()
    {
        int failed = 0;
        var run = (IEnumerator)GetType().GetMethod(Mod, Any).Invoke(this, null);
        while (true)
        {
            bool more;
            if (Time.realtimeSinceStartup > 60f) { Debug.Log("BENCH FAILED took over a minute"); failed = 1; break; }
            try { more = run.MoveNext(); }
            catch (Exception e) { Debug.Log("BENCH FAILED " + (e.InnerException ?? e)); failed = 1; break; }
            if (!more) break;
            yield return run.Current;
        }
        Debug.Log("BENCH DONE failed=" + failed);
#if UNITY_EDITOR
        UnityEditor.EditorApplication.Exit(failed);
#endif
    }

    // ── reflection: the mods' menus are internal ─────────────────────────

    static Type T(string assembly, string type) => (AppDomain.CurrentDomain.GetAssemblies().FirstOrDefault(a => a.GetName().Name == assembly) ?? Load(assembly)).GetType(type, true);

    static object Call(object on, string name, params object[] args)
    {
        var t = on as Type ?? on.GetType();
        var m = t.GetMethods(Any).First(x => x.Name == name && !x.IsGenericMethodDefinition && x.GetParameters().Length >= args.Length
            && x.GetParameters().Skip(args.Length).All(p => p.IsOptional)
            && x.GetParameters().Take(args.Length).Select((p, i) => args[i] == null || p.ParameterType.IsInstanceOfType(args[i])).All(ok => ok));
        return m.Invoke(on is Type ? null : on, args.Concat(m.GetParameters().Skip(args.Length).Select(p => p.DefaultValue)).ToArray());
    }

    static object Get(object on, string name)
    {
        for (var t = on as Type ?? on.GetType(); t != null; t = t.BaseType)
        {
            var p = t.GetProperty(name, Any); if (p != null) return p.GetValue(on is Type ? null : on);
            var f = t.GetField(name, Any); if (f != null) return f.GetValue(on is Type ? null : on);
        }
        throw new MissingMemberException(on.ToString(), name);
    }

    static void Set(object on, string name, object value)
    {
        for (var t = on as Type ?? on.GetType(); t != null; t = t.BaseType)
        {
            var p = t.GetProperty(name, Any); if (p != null && p.GetSetMethod(true) != null) { p.SetValue(on is Type ? null : on, value); return; }
            var f = t.GetField(name, Any); if (f != null) { f.SetValue(on is Type ? null : on, value); return; }
        }
        throw new MissingMemberException(on.ToString(), name);
    }

    // ── the windows ──────────────────────────────────────────────────────

    static IEnumerable<VisualElement> Roots() => FindObjectsByType<UIDocument>(FindObjectsSortMode.None)
        .Where(d => d.rootVisualElement != null && d.panelSettings != null).Select(d => d.rootVisualElement);

    static bool Seen(VisualElement e)
    {
        for (var x = e; x != null; x = x.parent) if (x.resolvedStyle.display == DisplayStyle.None || x.resolvedStyle.visibility == Visibility.Hidden || x.resolvedStyle.opacity < 0.05f) return false;
        return e.worldBound.width > 0f && e.worldBound.height > 0f;
    }

    static VisualElement Text(string text, int nth = 0) => Roots().SelectMany(r => r.Query<TextElement>().ToList())
        .Where(t => t.text == text && Seen(t)).OrderBy(t => t.worldBound.y).ThenBy(t => t.worldBound.x).Skip(nth).FirstOrDefault()
        ?? throw new Exception("no text \"" + text + "\" on screen");

    // The click goes to the text itself and bubbles, as a real one does.
    static void Click(string text, int nth = 0) => Click(Text(text, nth));
    static void Click(VisualElement e)
    {
        Vector2 at = e.worldBound.center;
        var was = new Event { type = EventType.MouseDown, mousePosition = at, button = 0, clickCount = 1 };
        using (var d = PointerDownEvent.GetPooled(was)) { d.target = e; e.SendEvent(d); }
        was.type = EventType.MouseUp;
        using (var u = PointerUpEvent.GetPooled(was)) { u.target = e; e.SendEvent(u); }
        using (var c = ClickEvent.GetPooled()) { c.target = e; e.SendEvent(c); }
    }

    static readonly WaitForSecondsRealtime Settle = new WaitForSecondsRealtime(0.5f);
    static RenderTexture target;

    // Every panel into one texture of the game's shape, twice as large.
    static void Aim()
    {
        if (target == null) target = new RenderTexture(1920 * Sharp, 1080 * Sharp, 24) { name = "docs" };
        foreach (var d in FindObjectsByType<UIDocument>(FindObjectsSortMode.None))
        {
            if (d.panelSettings == null || d.panelSettings.targetTexture == target) continue;
            d.panelSettings.targetTexture = target;
            d.panelSettings.clearColor = false;   // each panel would wipe the ones before it
        }
    }

    // Without a window no frame ever ends, so the panels are laid out and drawn by hand.
    static void Draw()
    {
        var was = RenderTexture.active;
        RenderTexture.active = target;
        GL.Clear(true, true, Back);
        RenderTexture.active = was;
        var u = typeof(VisualElement).Assembly.GetType("UnityEngine.UIElements.UIElementsRuntimeUtility", true);
        foreach (var step in new[] { "UpdatePanels", "RenderOffscreenPanels" })
            u.GetMethods(Any).First(m => m.Name == step && m.GetParameters().Length == 0).Invoke(null, null);
    }

    // `part`: what to cut out, with `edge` points around it.
    IEnumerator Shot(string name, Func<VisualElement> part, float edge = 0f, Rect? only = null)
    {
        Aim(); yield return Settle;
        Draw();
        var e = part();
        var root = e.panel.visualTree;
        float k = target.width / root.worldBound.width;
        var r = only ?? e.worldBound;
        // A field that is empty goes by its placeholder.
        var texts = e.Query<TextElement>().ToList().Where(l => !string.IsNullOrEmpty(l.text)).Select(l => (l.text, at: (VisualElement)l))
            .Concat(e.Query<TextField>().ToList().Where(f => string.IsNullOrEmpty(f.value) && !string.IsNullOrEmpty(f.textEdition.placeholder)).Select(f => (text: f.textEdition.placeholder, at: (VisualElement)f)));
        Save(name, new Rect((r.xMin - edge) * k, (r.yMin - edge) * k, (r.width + 2f * edge) * k, (r.height + 2f * edge) * k), texts.Where(l => Seen(l.at)).Select(l =>
        {
            var b = l.at.worldBound;
            // A label is often as wide as its row: the letters alone, where they start at its left.
            if (l.at is TextElement te && te.resolvedStyle.unityTextAlign.ToString().EndsWith("Left") && !(te is Button))
            {
                float pad = te.resolvedStyle.paddingLeft, wide = te.MeasureTextSize(te.text, 0f, VisualElement.MeasureMode.Undefined, 0f, VisualElement.MeasureMode.Undefined).x * 1.02f
                    + te.resolvedStyle.letterSpacing * te.text.Length;
                // Both are in the element's own units; the window is scaled.
                float z = te.layout.width > 0f ? b.width / te.layout.width : 1f;
                b.x += pad * z; b.width = Mathf.Min(b.width - pad * z, wide * z);
            }
            return (l.text, new Rect(b.x * k, b.y * k, b.width * k, b.height * k));
        }));
    }

    // A picture of a uGUI canvas: drawn by a camera of its own, since a batch-mode editor has no screen.
    IEnumerator ShotCanvas(string name, Func<RectTransform> part, float edge = 0f)
    {
        Aim();
        var eye = new GameObject("DocsEye").AddComponent<Camera>();
        eye.orthographic = true; eye.clearFlags = CameraClearFlags.SolidColor; eye.backgroundColor = Back; eye.targetTexture = target; eye.enabled = false;
        foreach (var c in FindObjectsByType<Canvas>(FindObjectsSortMode.None))
            if (c.isRootCanvas) { c.renderMode = RenderMode.ScreenSpaceCamera; c.worldCamera = eye; c.planeDistance = 10f; }
        yield return Settle;
        Canvas.ForceUpdateCanvases();
        eye.Render();
        Func<RectTransform, Rect> place = r =>
        {
            var p = new Vector3[4]; r.GetWorldCorners(p);
            Vector2 a = eye.WorldToScreenPoint(p[0]), b = eye.WorldToScreenPoint(p[2]);
            return Rect.MinMaxRect(a.x, target.height - b.y, b.x, target.height - a.y);
        };
        var at = place(part());
        edge *= Sharp;
        Save(name, new Rect(at.x - edge, at.y - edge, at.width + 2f * edge, at.height + 2f * edge),
             part().GetComponentsInChildren<TMPro.TMP_Text>().Where(l => l.text != "" && l.canvasRenderer.GetInheritedAlpha() > 0.05f).Select(l =>
             {
                 var b = l.textBounds; var t = l.transform;
                 Vector2 lo = eye.WorldToScreenPoint(t.TransformPoint(b.min)), hi = eye.WorldToScreenPoint(t.TransformPoint(b.max));
                 return (l.text, Rect.MinMaxRect(lo.x, target.height - hi.y, hi.x, target.height - lo.y));
             }));
        Destroy(eye.gameObject);
    }

    static readonly Color32 Back = new Color32(0x24, 0x26, 0x2C, 255);

    // `texts` and `r` in the target's pixels, from its top left.
    static void Save(string name, Rect r, IEnumerable<(string text, Rect at)> texts)
    {
        int x = Mathf.Max(0, Mathf.RoundToInt(r.x)), y = Mathf.Max(0, Mathf.RoundToInt(r.y));
        int w = Mathf.Min(target.width - x, Mathf.RoundToInt(r.width)), h = Mathf.Min(target.height - y, Mathf.RoundToInt(r.height));
        var was = RenderTexture.active;
        RenderTexture.active = target;
        var t = new Texture2D(w, h, TextureFormat.RGB24, false);
        t.ReadPixels(new Rect(x, target.height - y - h, w, h), 0, 0);
        RenderTexture.active = was;
        File.WriteAllBytes(Path.Combine(Out, name + ".png"), t.EncodeToPNG());
        File.WriteAllText(Path.Combine(Out, name + ".json"), "{\"size\":[" + w + "," + h + "],\"texts\":[\n" + string.Join(",\n", texts.Select(l =>
            "[" + Quote(l.text) + "," + string.Join(",", new[] { l.at.x - x, l.at.y - y, l.at.width, l.at.height }.Select(v => Mathf.RoundToInt(v).ToString())) + "]")) + "\n]}\n");
        Debug.Log("BENCH SHOT " + name + " " + w + "x" + h);
    }

    static string Quote(string s) => "\"" + s.Replace("\\", "\\\\").Replace("\"", "\\\"").Replace("\n", "\\n") + "\"";
}
