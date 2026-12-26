// Draws Celestine's own screens for the Celestine page, outside the game: the loading screen, the menu and the crash
// notice, by the code the game runs, over a drawn stretch of track. render.sh builds this into a small player, because
// only a player with a window calls OnGUI. The assembly is called Celestine.Tests, which may see Celestine's internals.
using System;
using System.Collections;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Reflection;
using Celestine;
using UnityEngine;

public sealed class LoaderShots : MonoBehaviour
{
    const int Wide = 1920, High = 1200;   // a window of 960 by 600, twice as sharp
    static string Out => Environment.GetEnvironmentVariable("DOCS_OUT");
    static string Home => Environment.GetEnvironmentVariable("DOCS_HOME");   // stands for the game's folder

    static readonly bool Docs = Environment.GetEnvironmentVariable("DOCS_SET") == "docs";   // the menu alone, for Celestine's docs

    static readonly (string Name, string Version, ModState State)[] Mods = Docs ? new[]
    {
        ("Broken example", "1.0.0", ModState.Failed), ("Example mod", "1.0.0", ModState.Loaded),
        ("Quartz", "3.0.8-alpha-14", ModState.Loaded), ("Sapphire", "1.0.0-a13", ModState.Loaded), ("Topaz", "1.5.0", ModState.Loaded),
    } : new[]
    {
        ("AdofaiTweaks", "2.9.3", ModState.Off), ("EnhancedEffectRemover", "2.0.4", ModState.Loaded), ("JALib", "1.0.0.45", ModState.Loaded),
        ("JipperResourcePack", "1.4.0", ModState.Loaded), ("Overlayer", "5.10.0", ModState.Loaded), ("Quartz", "3.0.8-alpha-14", ModState.Loaded),
        ("Sapphire", "1.0.0-a13", ModState.Loaded), ("Topaz", "1.5.0", ModState.Loaded), ("TUFHelperLite", "1.0.0", ModState.Loaded), ("XPerfect", "2.4.0", ModState.Loaded),
    };

    [RuntimeInitializeOnLoadMethod(RuntimeInitializeLoadType.AfterSceneLoad)]
    static void Boot() => new GameObject("Shots").AddComponent<LoaderShots>();

    static void Set(object on, string field, object value) => on.GetType().GetField(field, BindingFlags.NonPublic | BindingFlags.Instance).SetValue(on, value);
    static T Get<T>(object on, string field) => (T)on.GetType().GetField(field, BindingFlags.NonPublic | BindingFlags.Instance).GetValue(on);

    IEnumerator Start()
    {
        for (var i = 0; i < 60 && (Screen.width != Wide || Screen.height != High); i++) yield return null;
        Debug.Log($"SHOTS window {Screen.width}x{Screen.height}");
        if (Screen.width != Wide || Screen.height != High) { Application.Quit(1); yield break; }
        var log = new FileLog(Path.Combine(Home, "log"), "shots");
        var mods = Mods.Select(m => new ModCandidate(m.Name, m.Name, m.Version, null, ModKind.Umm, "", Array.Empty<Dependency>(), Array.Empty<string>(), 0, null)).ToList();

        var paths = new GamePaths(Home);
        MenuStyles.LoadFonts(Path.Combine(paths.LoaderDir, "Fonts"), log);

        if (!Docs)
        {
        var screen = new GameObject("Loading").AddComponent<LoadingScreen>();
        var p = new LoadingProgress(Mods.Select(m => (m.Name, m.Version)).ToList(), "3.4.0 (r150)", LoaderInfo.Version.ToString(), null, true);
        foreach (var m in mods.Take(6)) p.Done(new ModOutcome(m, ModState.Loaded, null, 0.1));
        Get<BarMotion>(screen, "_motion").Go(-100, p.Fraction, p.Fraction, 0.1f);
        screen.useGUILayout = false;
        Set(screen, "_p", p);
        yield return Shoot("celestine-load");
        screen.gameObject.SetActive(false);
        }

        gameObject.AddComponent<Track>();
        File.WriteAllText(paths.UpdatesPath, "{\"mods\":{\"XPerfect\":{\"update\":\"3.0.0\"}}}");
        File.WriteAllText(Path.Combine(paths.SettingsDir, "client.json"), "{\"openOnStart\":false}");
        var report = new LoadReport();
        for (var i = 0; i < mods.Count; i++) report.Add(mods[i], Mods[i].State, Mods[i].State == ModState.Failed ? "System.Exception: This example fails on purpose" : null);
        var store = new SettingsStore(paths.SettingsDir, log);
        var session = new ModSession(mods.Select(m => new Planned(m, null)).ToList(), new LoadResult(Array.Empty<LoadedMod>(), Array.Empty<IForeignMod>()), report, paths, "3.4.0", log, store,
            off: new HashSet<string>(Mods.Where(m => m.State == ModState.Off).Select(m => m.Name)));
        var diagnosis = new Diagnosis(paths, log, _ => null, (_, _) => Array.Empty<string>(), () => null);
        var menu = new GameObject("Menu").AddComponent<MenuBehaviour>();
        menu.Init(session.Rows, store, log, paths, "3.4.0", session, diagnosis);
        Set(menu, "_pageHooks", true);   // no mod pages here, so nothing to patch
        Set(menu, "_restarts", 0);       // the mods have no code here, which reads as switched since the start
        var cfg = Get<CelestineSettings>(menu, "_cfg");
        (cfg.uiSize, cfg.windowX, cfg.windowY, cfg.windowW, cfg.windowH) = Docs ? (1f, 112, 48, -1, -1) : (0.8f, 285, 52, 650, 494);
        yield return new WaitForSecondsRealtime(1f);   // its first drawing, off the screen

        menu.useGUILayout = true;   // or the track, which has a layout, is drawn over the notice
        if (Docs) Set(menu, "_noticeOff", true);   // the notice about the mod that failed lies over the window's corner
        else
        {
            diagnosis.Crashed("ExampleMod");
            yield return Shoot("celestine-crash");
            diagnosis.Dismiss();
        }
        typeof(MenuBehaviour).GetMethod("Toggle", BindingFlags.NonPublic | BindingFlags.Instance).Invoke(menu, null);
        yield return Shoot("celestine-menu");
        Debug.Log("SHOTS DONE");
        Application.Quit(0);
    }

    static IEnumerator Shoot(string name)
    {
        yield return new WaitForSecondsRealtime(1f);
        yield return new WaitForEndOfFrame();
        var t = ScreenCapture.CaptureScreenshotAsTexture();
        File.WriteAllBytes(Path.Combine(Out, name + ".png"), t.EncodeToPNG());
        Debug.Log($"SHOTS {name} {t.width}x{t.height}");
    }
}

/// <summary>What stands behind the menu and the notice: tiles on the way from left to right, and the two planets.</summary>
sealed class Track : MonoBehaviour
{
    const float Step = 66, Long = 31, Thick = 19;   // from a tile's middle to the next one's, to its end, to its side
    static readonly Color32 Back = new(0x11, 0x12, 0x19, 255), Fill = new(0x34, 0x39, 0x4c, 255), Edge = new(0x4b, 0x51, 0x6a, 255);
    static readonly Vector2Int[] Way = "RRRRRRUURRRDDDRRRUURRRRR".Select(c => c switch { 'R' => Vector2Int.right, 'U' => Vector2Int.down, _ => Vector2Int.up }).ToArray();

    void OnGUI()
    {
        GUI.depth = 100;   // behind the menu
        if (Event.current.type != EventType.Repaint) return;
        Paint(new Rect(0, 0, 960, 600), Back);
        var at = new Vector2(-48, 278);
        for (var i = 1; i < Way.Length; i++)
        {
            Tile(at, -Way[i - 1], Way[i]);
            at += (Vector2)Way[i] * Step;
        }
        Ball(new Vector2(480, 278), new Color32(0xee, 0x5b, 0x44, 255));
        Ball(new Vector2(480, 344), new Color32(0x4a, 0x8c, 0xff, 255));
    }

    static void Ball(Vector2 at, Color c) => Paint(new Rect(at.x - 15, at.y - 15, 30, 30), c, 15);

    static void Tile(Vector2 at, Vector2Int from, Vector2Int to)
    {
        foreach (var d in new[] { from, to }) Paint(Arm(at, d, 0), Edge);
        foreach (var d in new[] { from, to }) Paint(Arm(at, d, 1), Fill);
    }

    // The half of a tile that reaches from its middle towards `d`.
    static Rect Arm(Vector2 at, Vector2Int d, float inset)
    {
        var far = at + (Vector2)d * (Long - inset);
        float t = Thick - inset;
        Vector2 across = new(Mathf.Abs(d.y) * t, Mathf.Abs(d.x) * t), back = -(Vector2)d * t;
        var a = at + back - across; var b = far + across;
        return Rect.MinMaxRect(Mathf.Min(a.x, b.x), Mathf.Min(a.y, b.y), Mathf.Max(a.x, b.x), Mathf.Max(a.y, b.y));
    }

    static void Paint(Rect r, Color c, float round = 0)
        => GUI.DrawTexture(new Rect(r.x * 2, r.y * 2, r.width * 2, r.height * 2), Texture2D.whiteTexture, ScaleMode.StretchToFill, false, 0, c, 0, round * 2);
}
