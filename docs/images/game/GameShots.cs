// Pictures of the mods inside the running game, for the documentation: a small private mod that opens each window by
// code, saves the whole game picture and quits the game. Run it with ./shots.sh (all pictures) or
// ./shots.sh mods timeline hz-tool (one run, only those pictures). shots.sh builds it, starts the game with default
// settings and puts the player's own mods, settings and saves back afterwards.
// Beside each picture goes a .json with the place of every text in it, as ../Bench.cs writes it, plus the window's rectangle.
using System;
using System.Collections;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Reflection;
using ADOFAI;
using HarmonyLib;
using TMPro;
using UnityEngine;
using UnityEngine.SceneManagement;
using UnityEngine.UIElements;

namespace DocsShots
{
    public static class Main
    {
        public static bool Load(UnityModManagerNet.UnityModManager.ModEntry entry)
        {
            Bench.Begin(entry.Path);
            return true;
        }
    }
}

public sealed partial class Bench
{
    static string _clean, _log, _level, _run;
    static HashSet<string> _only;

    public static void Begin(string folder)
    {
        // run.txt: output folder, log file, level file, name of the run, then the pictures wanted (none = all)
        var l = File.ReadAllLines(Path.Combine(folder, "run.txt"));
        _clean = l[0]; _log = l[1]; _level = l[2]; _run = l[3];
        _only = new HashSet<string>(l.Skip(4).Where(x => x != ""));
        var go = new GameObject("DocsShots");
        DontDestroyOnLoad(go);
        go.AddComponent<Game>();
    }

    static void Say(string s) => File.AppendAllText(_log, Time.realtimeSinceStartup.ToString("0.0") + " " + s + "\n");

    public sealed class Game : MonoBehaviour
    {
        float _end;
        bool _skip;

        IEnumerator Start()
        {
            _end = Time.realtimeSinceStartup + 235f;
            Say("run " + _run + ", screen " + Screen.width + "x" + Screen.height);
            Application.logMessageReceived += (text, stack, type) => { if (type == LogType.Exception) Say("game: " + text + " " + stack.Split('\n')[0]); };
            try { Patch(); } catch (Exception e) { Say("patch: " + e); }
            yield return Guard("start", Until(() => ADOBase.sceneName == "scnLevelSelect" && scrController.instance != null, 90f), 95f);
            yield return new WaitForSecondsRealtime(4f);
            yield return _run == "loader" ? Loader() : _run == "quartz" ? Quartz() : _run == "quartz-next" ? QuartzNext() : Mods();
            Say("done");
            Leave();
        }

        void Update()
        {
            Application.runInBackground = true;
            if (_end > 0f && Time.realtimeSinceStartup > _end) { _end = 0f; Say("time limit"); Leave(); }
        }

        // The editor would ask about the changed level first.
        static void Leave()
        {
            if (Ed != null) Try("quit", () => Set(Ed, "forceQuit", true));
            Application.Quit();
        }

        // One picture: what goes wrong in it is logged and the next one follows.
        IEnumerator One(string name, IEnumerator steps)
        {
            if (_only.Count > 0 && !_only.Contains(name.Substring(name.IndexOf('/') + 1))) yield break;
            yield return Guard(name, steps, 45f);
        }

        IEnumerator Guard(string name, IEnumerator steps, float limit)
        {
            var stack = new Stack<IEnumerator>(); stack.Push(steps);
            float end = Time.realtimeSinceStartup + limit;
            while (stack.Count > 0)
            {
                bool more;
                try
                {
                    if (Time.realtimeSinceStartup > end) throw new Exception("took over " + limit + " s");
                    more = stack.Peek().MoveNext();
                }
                catch (Exception e) { Say("FAILED " + name + ": " + ((e as TargetInvocationException)?.InnerException ?? e)); yield break; }
                if (!more) { stack.Pop(); continue; }
                if (stack.Peek().Current is IEnumerator inner) stack.Push(inner); else yield return stack.Peek().Current;
            }
        }

        static IEnumerator Until(Func<bool> what, float limit)
        {
            float end = Time.realtimeSinceStartup + limit;
            while (!what()) { if (Time.realtimeSinceStartup > end) throw new Exception("waited " + limit + " s"); yield return null; }
        }
        static object Wait(float s) => new WaitForSecondsRealtime(s);

        // ── the runs ─────────────────────────────────────────────────────

        IEnumerator Loader()
        {
            yield return One("celestine/celestine-menu", CelestineMenu(T("Celestine.Core", "Celestine.MenuBehaviour")));
        }

        // The released menu.
        IEnumerator Quartz()
        {
            // Sizes in the menu's own units: the screen has 2259x1271, the window opens with 1506x847.
            Vector2 tall = new Vector2(1506, 1230), wide = new Vector2(1900, 1180);
            Action editor = () => { Set(Get(Q("Core.MainCore"), "Conf"), "KvInspectorWidth", 380f); ShowKeys("advanced"); };   // wide enough for its five tabs
            yield return One("quartz/main-menu", QuartzPage("main-menu", "home.overview", null, () => Sidebar(1)));
            Try("sidebar", () => Sidebar(0));
            yield return One("quartz/panels-page", QuartzPage("panels-page", "overlay.panels", tall, OpenPanel, ClearName));
            yield return One("quartz/panels-page-look", QuartzPage("panels-page-look", "overlay.panels", tall, OpenPanel, () => ScrollMenu("Prefix")));
            yield return One("quartz/key-viewer-editor", QuartzPage("key-viewer-editor", "overlay.keyviewer", wide, editor, PickKey));
            yield return One("quartz/key-viewer-editor-add", QuartzPage("key-viewer-editor-add", "overlay.keyviewer", wide, editor, PickKey, () => Press("kvi_add")));
            yield return One("quartz/key-viewer-editor-file", QuartzPage("key-viewer-editor-file", "overlay.keyviewer", wide, editor, PickKey, () => Press("keyviewer_editor_file")));
            yield return One("quartz/key-viewer-quick", QuartzPage("key-viewer-quick", "overlay.keyviewer", tall, TenKeys));
            yield return One("quartz/key-viewer-quick-look", QuartzPage("key-viewer-quick-look", "overlay.keyviewer", tall, TenKeys, () => ScrollMenu("3. Look")));
            yield return One("quartz/reorganize-hub", QuartzHub());
        }

        // The menu of the unreleased facet-preview branch.
        IEnumerator QuartzNext()
        {
            // Sizes in points of a 1920x1080 screen; null = as the window opens.
            Rect tall = new Rect(335, 30, 1250, 1020), wide = new Rect(160, 60, 1600, 960);
            yield return One("quartz/main-menu", NextPage("main-menu", "home.overview", null, null, null));
            yield return One("quartz/panels-page", NextPage("panels-page", "overlay.panels", tall, QuartzPanel, null));
            yield return One("quartz/panels-page-look", NextPage("panels-page-look", "overlay.panels", tall, null, () => Scroll("Appearance")));
            yield return One("quartz/key-viewer-editor", NextPage("key-viewer-editor", "overlay.keyviewer", wide, null, NextPickKey));
            yield return One("quartz/key-viewer-quick", NextPage("key-viewer-quick", "overlay.keyviewer", wide, null, NextTenKeys));
            yield return One("quartz/key-viewer-quick-keys", NextPage("key-viewer-quick-keys", "overlay.keyviewer", wide, null, () => Scroll("2. Keys")));
            yield return One("quartz/reorganize-hub", NextHub());
        }

        // Brings the row with this text to the top of its page.
        static void Scroll(string text)
        {
            VisualElement at = Text(text), v = at;
            while (!(v is ScrollView)) v = v.parent;
            var page = (ScrollView)v;
            page.scrollOffset += new Vector2(0f, at.worldBound.y - page.contentViewport.worldBound.y - 10f);
        }

        IEnumerator Mods()
        {
            if (_only.Count == 0 || _only.Contains("overlay-play") || _only.Contains("edit-positions"))
            {
                yield return Guard("topaz play", Play(26), 60f);
                yield return One("topaz/overlay-play", Shoot("topaz/overlay-play", null));
                yield return One("topaz/edit-positions", EditPositions());
            }
            if (_only.Count > 0 && _only.All(n => n == "overlay-play" || n == "edit-positions")) yield break;
            _skip = true;
            yield return Guard("editor", Editor(), 60f);
            if (_skip) yield break;
            yield return One("sapphire/editor-overview", Overview());
            yield return One("sapphire/timeline", Timeline());
            yield return One("sapphire/event-panel", EventPanel());
            yield return One("sapphire/select-events", SelectEvents());
            yield return One("sapphire/hz-tool", HzTool());
            yield return One("sapphire/shape-library", ShapeLibrary());
            yield return One("sapphire/decoration-browser", Decorations());
            yield return One("sapphire/filter-manager", Filters());
            yield return One("sapphire/angle-pad", AnglePad());
            yield return One("sapphire/audio-window", Audio());
            yield return One("sapphire/multitrack", Multitrack());
        }

        static void Try(string what, Action a) { try { a(); } catch (Exception e) { Say(what + ": " + ((e as TargetInvocationException)?.InnerException ?? e)); } }

        // ── Celestine and Quartz ─────────────────────────────────────────

        IEnumerator CelestineMenu(Type menu)
        {
            object m = Get(menu, "Current");
            if (!(bool)Get(m, "_visible")) Call(m, "Toggle");
            Set(m, "_noticeOff", true);   // the notice about the broken mod lies over the window's corner
            yield return Wait(2f);
            yield return Shoot("celestine/celestine-menu", () => (Rect)Get(m, "_rect"));
        }

        static Type Q(string type) => T("QuartzUmm", "Quartz." + type);

        static Type Ui => Q("UI.UICore");
        static Type KvPage => Q("Features.KeyViewer.PageKeyViewer");
        static RectTransform Panel => (RectTransform)Get(Ui, "Panel");

        IEnumerator QuartzPage(string file, string page, Vector2? size, params Action[] steps)
        {
            Call(Ui, "Open", true);
            Call(Q("UI.Factory.MenuFactory"), "SetState", Call(Q("UI.Nav.NavRegistry"), "StateFor", page));
            if (size != null) { Set(Ui, "LastPanelSize", size.Value); Panel.sizeDelta = size.Value; } else Call(Ui, "ResetScalePosition", true);
            yield return Wait(1.5f);
            foreach (var step in steps) { step(); yield return Wait(1f); }
            yield return Shoot("quartz/" + file, () => On(Panel));
        }

        // 0 = widens under the mouse (the default), 1 = always wide
        static void Sidebar(int mode)
        {
            Set(Get(Q("Core.MainCore"), "Conf"), "Sidebar", Enum.ToObject(Q("IO.SidebarMode"), mode));
            Call(Ui, "ApplySidebarMode");
        }

        static void ShowKeys(string view) => ((Delegate)Get(KvPage, "activeShow")).DynamicInvoke(view, false);

        // The name field says what it is only while it is empty.
        static void ClearName()
        {
            var field = Panel.GetComponentsInChildren<TMP_InputField>().First(f => f.text == "left");
            field.text = ""; field.onEndEdit.Invoke("");
        }

        static void OpenPanel()
        {
            QuartzPanel();
            Set(((IList)Get(Get(Q("Features.Panels.PanelsOverlay"), "Conf"), "Panels"))[0], "Name", "left");
            Call(Q("Features.Panels.PagePanels"), "RebuildPanelsList");
            object first = ((IEnumerable)Get(Q("UI.Generator.GenerateUI"), "Sections")).Cast<object>().Last(x => (string)Get(x, "Title") == "left");
            Call(first, "SetExpanded", true, false, false);
        }

        // Brings the row with this text to the top of the menu's page.
        static void ScrollMenu(string text)
        {
            object scroll = Call(Ui, "ScrollOf", Get(Ui, "CurrentMenuState"));
            var view = (RectTransform)Get(scroll, "viewport");
            Rect row = On((RectTransform)view.GetComponentsInChildren<TMP_Text>().First(t => t.text == text).transform);
            Call(scroll, "JumpTo", (float)Get(scroll, "Offset") + (row.y - On(view).y) / view.lossyScale.y - 10f);
        }

        static void TenKeys()
        {
            ShowKeys("quick");
            Call(Q("Features.KeyViewer.Layout.KvQuickActions"), "PickStock", Call(Q("Features.KeyViewer.Layout.KvPresets"), "StyleForKeys", 10), "10 Keys");
        }

        static void PickKey()
        {
            object canvas = Get(FindObjectsByType(Q("Features.KeyViewer.Editor.KvCanvasDriver"), FindObjectsSortMode.None)[0], "Owner");
            var all = ((IEnumerable)Call(Get(canvas, "Document"), "AllElements", Get(canvas, "Tab"))).Cast<object>().ToList();
            var one = Array.CreateInstance(all[2].GetType(), 1); one.SetValue(all[2], 0);
            Call(canvas, "SetSelection", one);
        }

        static void Press(string icon)
        {
            var go = GameObject.Find("IconButton_" + icon);
            var e = new UnityEngine.EventSystems.PointerEventData(UnityEngine.EventSystems.EventSystem.current) { button = UnityEngine.EventSystems.PointerEventData.InputButton.Left };
            var on = go.GetComponent<UnityEngine.EventSystems.EventTrigger>();
            on.OnPointerEnter(e); on.OnPointerDown(e); on.OnPointerUp(e); on.OnPointerExit(e);
        }

        IEnumerator QuartzHub()
        {
            if ((bool)Get(Ui, "IsOpen")) Call(Ui, "Close", true);
            yield return Play(20);
            Auto();
            Call(Ui, "OpenToHub");
            yield return Wait(1.5f);
            var hub = Q("UI.Utility.Reorganizer");
            Action<string> pick = name => Call(hub, "Select", ((IEnumerable)Get(hub, "handles")).Cast<object>().First(h => ((Func<string>)Get(h, "GetName"))?.Invoke() == name));
            pick("Key Viewer"); Call(hub, "MoveSelected", 1460f, null);   // it opens under the hub's buttons
            pick("Combo");
            yield return Wait(1f);
            yield return Shoot("quartz/reorganize-hub", null);
        }

        // ── Quartz, the next menu ────────────────────────────────────────

        static Type Shell => Q("UI.FacetUi.QuartzShell");

        IEnumerator NextPage(string file, string page, Rect? size, Action before, Action after)
        {
            if (before != null) { before(); yield return Wait(0.5f); }
            Call(Shell, "Open", page);
            yield return Wait(1.5f);
            object window = Get(Shell, "Window"); var was = Get(window, "Rect");
            if (size != null) { Set(window, "Rect", size.Value); yield return Wait(1f); }
            if (after != null) { after(); yield return Wait(1f); }
            yield return Shoot("quartz/" + file, () => On((VisualElement)Get(window, "Root")));
            Set(window, "Rect", was);
            Call(Shell, "Hide");
            yield return Wait(0.5f);
        }

        static void QuartzPanel()
        {
            var stats = (IList)Get(((IList)Get(Get(Q("Features.Panels.PanelsOverlay"), "Conf"), "Panels"))[0], "Stats");
            stats.Clear();
            foreach (var id in new[] { "xaccuracy", "tbpm", "text" }) stats.Add(Activator.CreateInstance(Q("Features.Panels.StatEntry"), id));
            Set(stats[2], "Text", "Example text");
        }

        static void NextTenKeys()
        {
            Call(Q("Features.KeyViewer.Layout.KvQuickActions"), "PickStock", Call(Q("Features.KeyViewer.Layout.KvPresets"), "StyleForKeys", 10), "10 Keys");
            Call(Q("UI.FacetUi.KeyViewerEditor.KvEditorPage"), "Edit", Get(Get(Q("Features.KeyViewer.Layout.KvStore"), "Current"), "SelectedTab"));
        }

        static void NextPickKey()
        {
            var page = Q("UI.FacetUi.KeyViewerEditor.KvEditorPage");
            var all = ((IEnumerable)Call(Get(page, "Model"), "Elements")).Cast<object>().ToList();
            var one = Array.CreateInstance(all[2].GetType(), 1); one.SetValue(all[2], 0);
            Call(Get(page, "Editor"), "Select", one);
        }

        IEnumerator NextHub()
        {
            yield return Play(20);
            Auto();
            Call(Shell, "EditLayout");
            yield return Wait(1.5f);
            Try("pick an overlay", () =>
            {
                var e = Get(Q("Prism.QuartzLayout"), "editor");
                Set(e, "_selected", ((IEnumerable)Get(e, "_all")).Cast<object>().First(f => ((Label)Get(f, "Tag")).text == "Combo")); Call(e, "SelectionChanged");
            });
            yield return Wait(1f);
            yield return Shoot("quartz/reorganize-hub", null);
        }

        // ── Topaz ────────────────────────────────────────────────────────

        // The level goes on by itself behind an editor, without the game's green word over the picture.
        static void Auto()
        {
            RDC.auto = true;
            foreach (var x in FindObjectsByType<scrShowIfDebug>(FindObjectsInactive.Include, FindObjectsSortMode.None)) x.transform.localScale = Vector3.zero;
        }

        IEnumerator EditPositions()
        {
            Auto();
            Call(T("Topaz", "Topaz.UI.LocationEditor"), "Open");
            yield return Wait(1.5f);
            yield return Shoot("topaz/edit-positions", null);
            Call(T("Topaz", "Topaz.UI.LocationEditor"), "Close");
        }

        // Plays the level with pressed keys up to a tile: with autoplay the combo and the key viewer would stay empty.
        IEnumerator Play(int tiles)
        {
            scrController.instance.LoadCustomLevel(_level, "");
            yield return Until(() => scrController.instance != null && scrController.instance.gameworld && ADOBase.sceneName != "scnLevelSelect", 30f);
            RDC.auto = false;
            float nudge = 0f; int pressed = 0; var was = States.None;
            while (true)
            {
                yield return null;
                var c = scrController.instance;
                if (c == null) continue;
                if (c.state != was) Say("play: " + (was = c.state) + " at tile " + c.currentSeqID);
                if (was != States.Countdown && was != States.Checkpoint && was != States.PlayerControl)
                {
                    // The level waits for a first key.
                    if (Time.realtimeSinceStartup > nudge) { nudge = Time.realtimeSinceStartup + 1.5f; _key = KeyCode.Space; _press = Time.frameCount + 1; }
                    continue;
                }
                if (c.currentSeqID >= tiles) break;
                if (_press < Time.frameCount && c.planetarySystem.chosenPlanet.AutoShouldHitNow())
                {
                    _key = new[] { KeyCode.Alpha2, KeyCode.P, KeyCode.E, KeyCode.Equals, KeyCode.C, KeyCode.Period }[pressed++ % 6];   // keys of Topaz's stock layout
                    _press = Time.frameCount + 1;
                }
            }
        }

        // ── Sapphire ─────────────────────────────────────────────────────

        static Type S(string type) => T("Sapphire", "Sapphire." + type);
        static scnEditor Ed => scnEditor.instance;

        IEnumerator Editor()
        {
            GCS.sceneToLoad = "scnEditor"; GCS.worldEntrance = null;
            SceneManager.LoadScene("scnEditor");
            yield return Until(() => ADOBase.sceneName == "scnEditor" && Ed != null && Ed.initialized && Ed.floors.Count > 1, 40f);
            yield return Wait(3f);
            Call(Ed, "OpenLevel", _level);
            yield return Until(() => Ed.customLevel.levelPath == _level && !(bool)Get(Ed, "isLoading") && Ed.floors.Count > 20, 20f);
            yield return Wait(2f);
            RDC.auto = false;
            _skip = false;
        }

        static void Pick(int floor) => Call(Ed, "SelectFloor", Ed.floors[floor], true);
        static List<LevelEvent> At(int floor) => Ed.events.Where(e => e.floor == floor).ToList();
        static Func<Rect> Kit(string type, string kit = "Kit") => () => On((RectTransform)((GameObject)Get(Get(S(type), kit), "PanelGo")).transform);

        // Every window but the two rails' own closed, the timeline on its events, one tile picked.
        IEnumerator Clear(int floor)
        {
            foreach (var w in new[] { "EditorHzTool", "EditorShapeLibrary", "EditorVisualizer", "EditorDecoMenu", "EditorFilterPicker" }) Try("close " + w, () => Call(S(w), "SetOpen", false));
            Call(S("EditorEvents"), "SetMode", 0);
            Pick(floor);
            Reveal("EditorEventSelector"); Reveal("EditorEventPanel");
            yield return Wait(1.2f);
        }

        static void Reveal(string type) => Try("show " + type, () => Call(T("Sapphire", "Sapphire.UI.PanelKit"), "Reveal", Get(S(type), "Kit")));

        // For the windows that let the level shine through: the ring of direction keys away, the window clear of the game's text.
        static void Clean(string type, float lower)
        {
            Call(Ed, "UpdateFloorDirectionButtons", false);
            var go = Get(Get(S(type), "Kit"), "PanelGo") as GameObject;
            if (go != null) ((RectTransform)go.transform).anchoredPosition -= new Vector2(0f, lower);
        }

        IEnumerator Overview()
        {
            yield return Clear(8);
            yield return Shoot("sapphire/editor-overview", null);
        }

        IEnumerator Timeline()
        {
            yield return Clear(8);
            var ev = S("EditorEvents");
            var open = (HashSet<int>)Get(ev, "_openCats");
            open.Add((int)LevelEventCategory.VisualFx);
            Set(ev, "_tlSig", Convert.ChangeType(0, ev.GetField("_tlSig", Any).FieldType)); Set(ev, "_viewDirty", true);
            yield return Wait(1.5f);
            yield return Shoot("sapphire/timeline", () => Both(On((RectTransform)Get(ev, "_stripRect")), On((RectTransform)Get(ev, "_headRect"))));
            open.Clear();
        }

        IEnumerator EventPanel()
        {
            yield return Clear(8);
            var here = At(8); var panel = S("EditorEventPanel");
            Set(panel, "_icons", false);   // the list view, where a folder stands open
            Call(S("EventFolders"), "Create", Ed, 8, "Camera", here.Where(e => e.eventType == LevelEventType.MoveCamera).Take(2).ToList(), null, null);
            Call(S("EditorEventPanel"), "Refresh");
            yield return Wait(0.8f);
            var sel = (HashSet<LevelEvent>)Get(panel, "_sel");
            sel.Clear();
            sel.Add(here.Last(e => e.eventType == LevelEventType.MoveCamera)); sel.Add(here.First(e => e.eventType == LevelEventType.Flash));
            Call(panel, "Refresh");
            yield return Wait(1f);
            yield return Shoot("sapphire/event-panel", Kit("EditorEventPanel"));
            Set(panel, "_icons", true); sel.Clear(); Call(panel, "Refresh");
        }

        IEnumerator SelectEvents()
        {
            yield return Clear(10);
            Call(S("EventSelect"), "Enter");
            Call(S("EventSelect"), "Set", Ed.events.Where(e => e.floor >= 8 && e.floor <= 14).ToList(), false);
            yield return Wait(1.2f);
            yield return Shoot("sapphire/select-events", () => On((RectTransform)Rt(Get(S("EventSelect"), "_bar"))));
            Call(S("EventSelect"), "Leave");
        }

        static Transform Rt(object o) => o as Transform ?? (o as GameObject)?.transform ?? ((Component)o).transform;

        IEnumerator HzTool()
        {
            yield return Clear(20);
            var t = S("EditorHzTool");
            Call(t, "SetOpen", true);
            yield return Wait(0.5f);
            Num(t, "_hz", 20); Num(t, "_bpm", 175); Num(t, "_beats", 4);
            var l = t.GetField("_lock", Any); l.SetValue(null, Enum.Parse(l.FieldType, "Bpm"));
            Set(t, "_layoutSig", Get(t, "NoSig"));
            Reveal("EditorHzTool"); Clean("EditorHzTool", 0);
            yield return Wait(1.2f);
            yield return Shoot("sapphire/hz-tool", Kit("EditorHzTool"));
        }

        static void Num(Type t, string field, double v) { var f = t.GetField(field, Any); f.SetValue(null, Convert.ChangeType(v, f.FieldType)); }

        IEnumerator ShapeLibrary()
        {
            yield return Clear(20);
            var t = S("EditorShapeLibrary"); var store = S("ShapeStore");
            Call(t, "SetOpen", true);
            // A shape with twirls and more than one key count: only those have Rotate and the row of counts.
            Func<object, List<object>> variants = x => ((IEnumerable)Get(x, "Variants")).Cast<object>().ToList();
            var s = new[] { "Pseudo curves", "Pseudo polygons", "Triplet chords" }.SelectMany(c => ((IEnumerable)Call(store, "InCategory", c)).Cast<object>())
                .Where(x => variants(x).Any(v => ((bool[])Get(v, "Twirls")).Any(on => on))).OrderByDescending(x => variants(x).Count).First();
            Say("shape " + Get(s, "Name") + " in " + Get(s, "Category") + ", " + variants(s).Count + " variants");
            ((HashSet<string>)Get(t, "_openedBuiltIn")).Add((string)Get(s, "Category"));
            yield return Wait(0.5f);
            Call(t, "Refresh", Get(s, "Id"));
            Reveal("EditorShapeLibrary"); Clean("EditorShapeLibrary", 110);
            yield return Wait(1.2f);
            yield return Shoot("sapphire/shape-library", Kit("EditorShapeLibrary"));
        }

        IEnumerator Decorations()
        {
            yield return Clear(10);
            var f = S("DecoFolders"); var decos = Ed.decorations.ToList();
            var a = Call(f, "Create", Ed, 0, "Shapes"); var b = Call(f, "Create", Ed, 0, "Effects");
            foreach (var d in decos.Take(2)) Call(f, "Put", Ed, d, a);
            Call(f, "Put", Ed, decos[2], b);
            // Wider than it opens: its buttons cut "Group by tags: on" at the default width.
            var kit = T("Sapphire", "Sapphire.UI.PanelKit"); float wide = (float)Get(kit, "_sideWL");
            Set(kit, "_sideWL", 460f);
            Call(S("EditorDecoMenu"), "Open");
            Reveal("EditorDecoMenu");
            yield return Wait(1f);
            Try("pick a decoration", () => Call(Ed, "SelectDecoration", Ed.decorations.Last(), true, true, false, false));
            yield return Wait(1.5f);
            yield return Shoot("sapphire/decoration-browser", Kit("EditorDecoMenu"));
            Set(kit, "_sideWL", wide);
        }

        IEnumerator Filters()
        {
            yield return Clear(12);
            // Pictures, Favorites and Recent belong to the newer filter event.
            Call(Ed, "AddEvent", 12, LevelEventType.SetFilterAdvanced);
            Call(S("EditorFilterPicker"), "Open", At(12).First(e => e.eventType == LevelEventType.SetFilterAdvanced));
            yield return Wait(10f);
            yield return Shoot("sapphire/filter-manager", () => Both(Kit("EditorFilterPicker", "K")(), Kit("EditorFilterPicker", "KS")()));
        }

        IEnumerator AnglePad()
        {
            yield return Clear(Ed.floors.Count - 1);
            var settings = Get(S("MainClass"), "Settings");
            Set(settings, "FeatQuickChart", true);
            yield return Wait(1f);
            Call(S("EditorQuickChart"), "OpenPadWith", "(90t 90)*4");
            yield return Wait(1.5f);
            yield return Shoot("sapphire/angle-pad", () => On((RectTransform)GameObject.Find("AnglePad").transform));
            Set(settings, "FeatQuickChart", false);
        }

        IEnumerator Audio()
        {
            yield return Clear(20);
            Call(S("EditorVisualizer"), "Open");
            Reveal("EditorVisualizer");
            Call(S("AudioAnalysis"), "Request");
            yield return Wait(1f);
            Clean("EditorVisualizer", 25);
            var a = S("AudioAnalysis");
            yield return Until(() => Get(a, "Status").ToString() != "Loading", 30f);
            Say("analysis " + Get(a, "Status") + " " + Get(a, "StatusNote"));
            yield return Wait(2f);
            yield return Shoot("sapphire/audio-window", Kit("EditorVisualizer"));
        }

        IEnumerator Multitrack()
        {
            yield return Clear(20);
            var m = S("EditorMultitrack");
            Call(m, "CreateFrom", Ed, new List<int> { 21, 22, 23, 24, 25, 26 });
            yield return Wait(0.8f);
            Call(S("MultitrackSwap"), "Enter", Ed, Get(m, "CurrentId"));
            yield return Wait(1f);
            var at = ((RectTransform)((GameObject)Get(Get(m, "K"), "PanelGo")).transform).anchoredPosition;
            Call(Get(m, "K"), "SetRect", new Rect(at.x, at.y, 340f, 690f));   // tall enough for every row
            float zoom = (float)Get(Ed, "camUserSizeMultiplier");
            Set(Ed, "camUserSizeMultiplier", zoom * 2.3f); scrCamera.instance.userSizeMultiplier = zoom * 2.3f;   // the main track beside it
            yield return Wait(4f);
            yield return Shoot("sapphire/multitrack", Kit("EditorMultitrack", "K"));
            Call(S("MultitrackSwap"), "Leave", true, true);
        }

        // ── the picture ──────────────────────────────────────────────────

        IEnumerator Shoot(string file, Func<Rect> window)
        {
            string home = Environment.GetFolderPath(Environment.SpecialFolder.UserProfile);
            foreach (var t in FindObjectsByType<TMP_Text>(FindObjectsSortMode.None)) if (t.text != null && t.text.Contains(home)) t.text = t.text.Replace(home, "/Users/player");
            _imgui.Clear();
            yield return new WaitForEndOfFrame();
            var shot = ScreenCapture.CaptureScreenshotAsTexture();
            int w = shot.width, h = shot.height;
            var plain = new Texture2D(w, h, TextureFormat.RGB24, false);
            plain.SetPixels32(shot.GetPixels32()); plain.Apply();
            string path = Path.Combine(_clean, file);
            Directory.CreateDirectory(Path.GetDirectoryName(path));
            File.WriteAllBytes(path + ".png", plain.EncodeToPNG());
            Destroy(shot); Destroy(plain);
            Rect? win = null;
            try { if (window != null) win = window(); } catch (Exception e) { Say("window of " + file + ": " + e.Message); }
            var screen = new Rect(0, 0, w, h);
            var texts = Toolkit().Concat(Canvases()).Concat(_imgui).Where(t => t.at.width > 1f && t.at.height > 1f && screen.Contains(t.at.center)).ToList();
            if (win is Rect r) texts = texts.OrderBy(t => r.Contains(t.at.center) ? 0 : 1).ToList();
            Func<Rect, string> list = b => string.Join(",", new[] { b.x, b.y, b.width, b.height }.Select(v => Mathf.RoundToInt(v).ToString()));
            // Buttons without a word on them, by their name in the mod.
            string icons = string.Join(",\n", FindObjectsByType<RectTransform>(FindObjectsSortMode.None).Where(t => t.name.StartsWith("IconButton_")).Select(t => "[" + Quote(t.name.Substring(11)) + "," + list(On(t)) + "]"));
            if (icons != "") icons = ",\"icons\":[\n" + icons + "\n]";
            File.WriteAllText(path + ".json", "{\"size\":[" + w + "," + h + "]," + (win is Rect q ? "\"window\":[" + list(q) + "]," : "") + "\"texts\":[\n"
                + string.Join(",\n", texts.Select(t => "[" + Quote(t.text.Replace("\u0003", "")) + "," + list(t.at) + "]")) + "\n]" + icons + "}\n");
            Say("SHOT " + file + " " + w + "x" + h + ", " + texts.Count + " texts");
        }

        // A rectangle of a canvas in the picture's pixels, from the top left.
        static Rect On(RectTransform t)
        {
            var p = new Vector3[4]; t.GetWorldCorners(p);
            return Flip(t, p[0], p[2]);
        }

        static Rect On(VisualElement e) { var b = e.worldBound; float k = Screen.width / e.panel.visualTree.worldBound.width; return new Rect(b.x * k, b.y * k, b.width * k, b.height * k); }

        static Rect Both(Rect a, Rect b) => Rect.MinMaxRect(Mathf.Min(a.xMin, b.xMin), Mathf.Min(a.yMin, b.yMin), Mathf.Max(a.xMax, b.xMax), Mathf.Max(a.yMax, b.yMax));

        static Rect Flip(Component of, Vector3 lo, Vector3 hi)
        {
            var c = of.GetComponentInParent<Canvas>().rootCanvas;
            var cam = c.renderMode == RenderMode.ScreenSpaceOverlay ? null : c.worldCamera != null ? c.worldCamera : c.renderMode == RenderMode.WorldSpace ? Camera.main : null;
            Vector2 a = RectTransformUtility.WorldToScreenPoint(cam, lo), b = RectTransformUtility.WorldToScreenPoint(cam, hi);
            return Rect.MinMaxRect(Mathf.Min(a.x, b.x), Screen.height - Mathf.Max(a.y, b.y), Mathf.Max(a.x, b.x), Screen.height - Mathf.Min(a.y, b.y));
        }

        static IEnumerable<(string text, Rect at)> Canvases()
        {
            foreach (var g in FindObjectsByType<UnityEngine.UI.MaskableGraphic>(FindObjectsSortMode.None))
            {
                if (!g.isActiveAndEnabled || g.canvas == null || !g.canvas.enabled || g.color.a * g.canvasRenderer.GetInheritedAlpha() < 0.05f || g.canvasRenderer.cull) continue;
                string s; Rect at;
                if (g is TMP_Text l)
                {
                    s = l.GetParsedText(); if (string.IsNullOrWhiteSpace(s)) continue;
                    at = Flip(l, l.transform.TransformPoint(l.textBounds.min), l.transform.TransformPoint(l.textBounds.max));
                }
                else if (g is UnityEngine.UI.Text u && !string.IsNullOrWhiteSpace(u.text)) { s = u.text; at = On(u.rectTransform); }
                else continue;
                var mask = g.GetComponentInParent<UnityEngine.UI.RectMask2D>();
                if (mask != null && !On(mask.rectTransform).Contains(at.center)) continue;
                yield return (s.Trim('\u200B', '\n'), at);
            }
        }

        static IEnumerable<(string text, Rect at)> Toolkit()
        {
            foreach (var root in Roots())
            {
                float k = Screen.width / root.panel.visualTree.worldBound.width;
                var texts = root.Query<TextElement>().ToList().Where(l => !string.IsNullOrEmpty(l.text)).Select(l => (l.text, on: (VisualElement)l))
                    .Concat(root.Query<TextField>().ToList().Where(f => string.IsNullOrEmpty(f.value) && !string.IsNullOrEmpty(f.textEdition.placeholder)).Select(f => (text: f.textEdition.placeholder, on: (VisualElement)f)));
                foreach (var (text, on) in texts)
                {
                    if (!Seen(on)) continue;
                    var b = on.worldBound;
                    if (on is TextElement te && te.resolvedStyle.unityTextAlign.ToString().EndsWith("Left") && !(te is Button))
                    {
                        float pad = te.resolvedStyle.paddingLeft, z = te.layout.width > 0f ? b.width / te.layout.width : 1f;
                        float wide = te.MeasureTextSize(te.text, 0f, VisualElement.MeasureMode.Undefined, 0f, VisualElement.MeasureMode.Undefined).x * 1.02f + te.resolvedStyle.letterSpacing * te.text.Length;
                        b.x += pad * z; b.width = Mathf.Min(b.width - pad * z, wide * z);
                    }
                    bool cut = false;
                    for (var p = on.parent; p != null; p = p.parent) if (p is ScrollView v && !v.contentViewport.worldBound.Contains(b.center)) cut = true;
                    if (!cut) yield return (text, new Rect(b.x * k, b.y * k, b.width * k, b.height * k));
                }
            }
        }

        // ── what the pictures need from the game ─────────────────────────

        static int _press; static KeyCode _key;
        static readonly List<(string text, Rect at)> _imgui = new List<(string, Rect)>();
        static bool _measuring;

        static void Patch()
        {
            var h = new Harmony("PrismMods.DocsShots");
            Func<string, HarmonyMethod> mine = n => new HarmonyMethod(typeof(Game).GetMethod(n, Any));
            h.Patch(AccessTools.Method(typeof(RDInput), "GetMain"), postfix: mine(nameof(AddCount)));
            h.Patch(AccessTools.Method(typeof(RDInput), "GetStateKeys"), postfix: mine(nameof(AddKey)));
            h.Patch(AccessTools.Method(typeof(scrPlayer), "ValidInputWasTriggered"), postfix: mine(nameof(AnyKey)));
            // The player's mouse, so that nothing lies under it.
            h.Patch(AccessTools.PropertyGetter(typeof(Input), "mousePosition"), postfix: mine(nameof(Away3)));
            h.Patch(AccessTools.PropertyGetter(typeof(UnityEngine.EventSystems.BaseInput), "mousePosition"), postfix: mine(nameof(Away2)));
            if (_run != "loader") return;
            foreach (var m in typeof(GUIStyle).GetMethods(Any).Where(m => (m.Name == "Internal_Draw" || m.Name == "Internal_Draw2") && m.GetParameters()[1].ParameterType == typeof(GUIContent)))
                h.Patch(m, mine(nameof(Drawn)));
        }

        static void AddCount(ButtonState state, ref int __result) { if ((int)state == 0 && Time.frameCount == _press) __result++; }
        static void Away3(ref Vector3 __result) => __result = new Vector3(-50f, -50f, 0f);
        static void Away2(ref Vector2 __result) => __result = new Vector2(-50f, -50f);
        static void AnyKey(ref bool __result) { if (Time.frameCount == _press) __result = true; }
        static void AddKey(List<AnyKeyCode> __0, ButtonState __1)
        {
            if ((int)__1 == 0 && Time.frameCount == _press) __0.Add(new AnyKeyCode(_key, typeof(KeyCode), (a, b) => Equals(a, b)));
        }

        // The loader's menu is drawn afresh each frame; its texts are noted as they are drawn.
        static void Drawn(GUIStyle __instance, Rect __0, GUIContent __1)
        {
            if (_measuring || __1 == null || string.IsNullOrEmpty(__1.text) || Event.current == null || Event.current.type != EventType.Repaint) return;
            _measuring = true;
            try
            {
                var size = __instance.CalcSize(__1); var pad = __instance.padding;
                size.x -= pad.horizontal; size.y -= pad.vertical;
                float wide = Mathf.Min(size.x, __0.width), x = __0.x + pad.left, y = __0.y + pad.top + Mathf.Max(0f, (__0.height - pad.vertical - size.y) / 2f);
                string a = __instance.alignment.ToString();
                if (a.EndsWith("Center")) x = __0.center.x - wide / 2f; else if (a.EndsWith("Right")) x = __0.xMax - pad.right - wide;
                Vector2 lo = Unclip(new Vector2(x, y)), hi = Unclip(new Vector2(x + wide, y + size.y));
                _imgui.Add((__1.text, Rect.MinMaxRect(lo.x, lo.y, hi.x, hi.y)));
            }
            finally { _measuring = false; }
        }

        static readonly MethodInfo _unclip = AccessTools.Method(typeof(GUI).Assembly.GetType("UnityEngine.GUIClip"), "Unclip", new[] { typeof(Vector2) });
        static Vector2 Unclip(Vector2 v) => GUI.matrix.MultiplyPoint((Vector2)_unclip.Invoke(null, new object[] { v }));
    }
}
