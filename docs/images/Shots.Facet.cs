using System;
using System.Collections;
using System.Collections.Generic;
using System.Linq;
using Facet;
using UnityEngine;
using UnityEngine.UIElements;

// The windows the Facet pages build in their examples. render.sh gives the project Facet's own DLL to compile against.
public sealed partial class Bench
{
    static class MyModUi { public static readonly Host Host = Host.Create("MyMod", o => o.Log = m => Debug.Log("[MyMod] " + m)); }

    static Surface surface;

    // One window at a time, `width` wide and as high as its content.
    static Window Fresh(string title, float width, float height)
    {
        surface?.Dispose();
        surface = new Surface(MyModUi.Host, title.Replace(" ", ""), Layer.Window);
        return new Window(surface.Root, title, title, new Rect(120, 80, width, height));
    }

    IEnumerator Facet()
    {
        var w = Fresh("My Mod", 480, 200);
        Controls.Toggle(w.Body, "Enabled", Bind.Value(true));
        Controls.Slider(w.Body, "Opacity", Bind.Value(0.8f), o => { o.Min = 0f; o.Max = 1f; o.Step = 0.05f; });
        Controls.Text(w.Body, "Display name", Bind.Value("Player"));
        yield return Shot("window", () => Frame(Text("My Mod")));

        w = Fresh("Row kinds", 560, 400);
        Controls.Toggle(w.Body, "Enabled", Bind.Value(true));
        Controls.Slider(w.Body, "Opacity", Bind.Value(0.8f), o => { o.Min = 0f; o.Max = 1f; o.Step = 0.05f; });
        Controls.Choice(w.Body, "Size", Bind.Value(1), o => o.Items = new[] { "Small", "Medium", "Large" });
        Controls.Dropdown(w.Body, "Frame cap", Bind.Value(120), new[] { 60, 120, 240, 0 }, fps => fps == 0 ? "Unlimited" : fps.ToString());
        Controls.Text(w.Body, "Display name", Bind.Value("Player"));
        Controls.Colour(w.Body, "Outline", Bind.Value(Color.white));
        Controls.Key(w.Body, "Toggle overlay", Bind.Value("F8"), o => o.Chord = true);
        Controls.Info(w.Body, "Save folder", () => "Saves/MyMod");
        Controls.Danger(w.Body, "Reset every setting", "Reset", () => { });
        yield return Shot("rows", () => Frame(Text("Row kinds")));

        surface.Dispose(); surface = null;
        var settings = SettingsWindow.Open(MyModUi.Host, "settings-shot", "My Mod", new List<NavItem>
        {
            NavItem.Heading("General",
                new NavItem("Overlay", page => Controls.Toggle(page, "Enabled", Bind.Value(true))),
                new NavItem("Keys", page => Controls.Key(page, "Toggle overlay", Bind.Value("F8")))),
            NavItem.Heading("Advanced",
                new NavItem("Logging", page => Controls.Toggle(page, "Log each hit", Bind.Value(false)))),
        }, o => { o.RailWidth = 180f; o.Initial = new Rect(120, 80, 760, 400); });
        yield return Shot("settings-window", () => Frame(Text("My Mod")));
        settings.Dispose();

        w = Fresh("Layout", 900, 600);
        var boxes = new List<Box>
        {
            new Box { Key = "a", Rect = new Rect(90, 70, 260, 120), Colour = new Color32(0x3B, 0x6E, 0xF5, 255) },
            new Box { Key = "b", Hue = 0.7f, Rect = new Rect(420, 70, 280, 120), Colour = new Color32(0xF5, 0xB0, 0x55, 255) },
            new Box { Key = "c", Rect = new Rect(90, 240, 610, 140), Colour = new Color32(0x4C, 0xA9, 0x7B, 255) },
        };
        var canvas = Controls.Canvas<Box>(w.Body, "Layout", o =>
        {
            o.Items = () => boxes; o.Key = b => b.Key; o.GetRect = b => b.Rect; o.SetRect = (b, r) => b.Rect = r;
            o.Size = new Vector2(800, 450); o.UndoDocument = () => boxes;
        });
        Draw(canvas, boxes);
        yield return Settle;
        canvas.Select(new[] { boxes[1] });
        yield return Shot("canvas", () => Frame(Text("Layout")));

        w = Fresh("Profiles", 520, 100);
        var names = new List<string> { "Main", "Night", "Practice" };
        Controls.Reorder<string>(w.Body, o =>
        {
            o.Id = "profiles"; o.Title = "Profiles"; o.Scroll = true;
            o.Items = () => names; o.Key = n => n; o.Text = n => n;
            o.Selected = n => n == "Main"; o.Active = n => n == "Main"; o.Select = n => { };
            o.Move = (from, to) => { }; o.Rename = (n, name) => { };
            o.Add = () => new List<MenuItem> { new MenuItem { Text = "New profile", Run = () => { } } };
        });
        yield return Shot("profiles", () => Frame(Text("Profiles")));

        w = Fresh("Layout menus", 520, 200);
        var bar = Controls.MenuBar(w.Body, new List<MenuItem>
        {
            new MenuItem { Text = "File", Items = new List<MenuItem> { new MenuItem { Text = "Save", Shortcut = "Ctrl+S", Run = () => { } } } },
            new MenuItem { Text = "Edit", Items = new List<MenuItem>
            {
                new MenuItem { Text = "Delete", Shortcut = "Delete", Run = () => { }, Enabled = () => true },
                new MenuItem { Text = "Bring forward", Shortcut = "]", Run = () => { } },
                MenuItem.Separator,
                new MenuItem { Text = "Show grid", Checked = () => true, Run = () => { } },
            } },
        });
        yield return Settle;
        bar.Open(1);
        yield return Shot("menus", () => Frame(Text("Layout menus")));

        w = Fresh("Inspector", 900, 400);
        var cols = Controls.Columns(Ui.Box(w.Body), o => { o.Left = 55f; o.Right = 45f; o.RightFill = true; });
        var stage = Controls.Canvas<Box>(cols.Left, "Canvas", o =>
        {
            o.Items = () => boxes; o.Key = b => b.Key; o.GetRect = b => b.Rect; o.SetRect = (b, r) => b.Rect = r;
            o.Size = new Vector2(800, 450);
        });
        Draw(stage, boxes);
        var side = Ui.Scroll(cols.Right);
        Controls.Live(side, () => stage.SelectionVersion, box =>
        {
            Controls.Info(box, "Selected", () => stage.Selection.Count + " items");
            Controls.Slider(box, "Hue", Bind.Many(() => stage.Selection, b => b.Hue, (b, v) => b.Hue = v, key: b => b.Key, all: () => boxes));
            Controls.Text(box, "Name", Bind.Many(() => stage.Selection, b => b.Name, (b, v) => b.Name = v, key: b => b.Key, all: () => boxes));
        });
        yield return Settle;
        stage.Fit();
        stage.Select(new[] { boxes[0], boxes[1] });
        yield return Shot("inspector", () => Frame(Text("Inspector")));

        surface.Dispose();
        var both = new List<Surface>();
        Action<string, float> themed = (title, x) =>
        {
            both.Add(new Surface(MyModUi.Host, title, Layer.Window));   // a surface takes the theme it is created under
            var t = new Window(both.Last().Root, title, title, new Rect(x, 80, 320, 170));
            Controls.Toggle(t.Body, "Enabled", Bind.Value(true));
            Controls.Choice(t.Body, "Size", Bind.Value(1), o => o.Items = new[] { "Small", "Large" });
        };
        themed("Default theme", 60);
        using (Theme.Use(Theme.FromAccent(new Color(0.20f, 0.65f, 0.55f)))) themed("Accent theme", 400);
        yield return Shot("themes", () => both[1].Root, 0f, new Rect(48, 68, 684, 194));
    }

    static void Draw(Canvas<Box> canvas, List<Box> boxes)
    {
        foreach (var b in boxes)
        {
            var e = new VisualElement();
            e.style.position = Position.Absolute; e.style.backgroundColor = b.Colour;
            e.style.left = b.Rect.x; e.style.top = b.Rect.y; e.style.width = b.Rect.width; e.style.height = b.Rect.height;
            canvas.Content.Add(e);
        }
    }

    class Box { public string Key, Name = "Box"; public Rect Rect; public Color Colour; public float Hue = 0.4f; }
}
