# Use it from a mod

This page builds a minimal mod window in four steps: a host, a window, rows bound to the mod's settings,
and the calls that the mod makes every frame. The result is a window that opens on a key, edits three
settings, supports undo, and closes on Escape.

## 1. Create a host

A **host** represents your mod to Facet. It tells Facet where to log, how to translate your text and where
to store window positions. Create exactly one host per mod, once, and keep it in a static field:

```csharp
using Facet;
using UnityEngine;
using UnityEngine.UIElements;

static class MyModUi
{
    public static readonly Host Host = Host.Create("MyMod", o =>
    {
        o.Log = message => Debug.Log("[MyMod] " + message);
    });
}
```

The name (`"MyMod"`) identifies your mod; two mods must not share one. The configure lambda sets
`HostOptions`; only `Log` is set here, and [Hosts and languages](hosts.md) describes the rest.

## 2. Open a window

A **surface** is one UI Toolkit panel on the screen, drawn on a layer (`Layer.Window` for an ordinary
window). A **window** is the frame inside the surface: a title bar, a close button, a resize grip and a
body for your content. The following code creates both the first time the window opens, and only shows
the existing surface after that:

```csharp
static Surface _surface;

static void Toggle()
{
    if (_surface != null) { _surface.Visible = !_surface.Visible; return; }
    _surface = new Surface(MyModUi.Host, "MyModWindow", Layer.Window);
    var window = new Window(_surface.Root, "main", "My Mod", new Rect(120, 80, 480, 320));
    BuildPage(window.Body);
}
```

- The surface's name (`"MyModWindow"`) names its GameObject, which helps when you inspect the scene.
- The window's id (`"main"`) is the key under which Facet remembers the window's position and size.
- The rect is the first position and size, in panel points measured from the top-left corner. A window
  with a stored position opens there instead.
- The close button hides the surface. `Surface.Visible` shows it again with everything still built.
  Never hide a surface with `GameObject.SetActive`: UI Toolkit rebuilds the panel on the next show, and
  the window comes back empty.

## 3. Add rows bound to your settings

A **row** is a label and a control, connected to your data through a `Bind`: a getter that Facet reads on
every refresh and a setter that it calls on each change. The following settings class and page add a
switch, a slider and a text field:

```csharp
class Settings
{
    public bool Enabled = true;
    public float Opacity = 0.8f;
    public string DisplayName = "Player";
}

static Settings Cfg = new Settings();

static void BuildPage(VisualElement page)
{
    Controls.Toggle(page, "Enabled", Bind.To(() => Cfg.Enabled, v => Cfg.Enabled = v));
    Controls.Slider(page, "Opacity", Bind.To(() => Cfg.Opacity, v => Cfg.Opacity = v),
                    o => { o.Min = 0f; o.Max = 1f; o.Step = 0.05f; });
    Controls.Text(page, "Display name", Bind.To(() => Cfg.DisplayName, v => Cfg.DisplayName = v));
}
```

Each row records its changes in Facet's undo history, so Ctrl+Z (Cmd+Z on a Mac) undoes a change and the
arrows in the window's header show what will be undone. Because the getter is read again on every
refresh, a change made elsewhere shows in the window without a rebuild. Replacing `Cfg` with another
object, as a profile switch does, also shows at once.

The labels are English keys. Facet passes them through your host's translator, so the page code never
translates text itself; see [Hosts and languages](hosts.md).

## 4. Call Facet every frame

Facet does not read the keyboard or the mouse wheel by itself, because a runtime panel does not receive
them reliably. Your mod's per-frame update hands them over:

```csharp
static void Update()
{
    // Open and close the window, unless the player is typing in a Facet text field.
    if (!Facet.Input.TextFocused && UnityEngine.Input.GetKeyDown(KeyCode.F8)) Toggle();

    // Escape closes the topmost Facet window.
    if (UnityEngine.Input.GetKeyDown(KeyCode.Escape)) Facet.Input.HandleEscape();

    // Ctrl+Z undoes; Ctrl+Shift+Z and Ctrl+Y redo. Command counts as Ctrl.
    bool ctrl = UnityEngine.Input.GetKey(KeyCode.LeftControl) || UnityEngine.Input.GetKey(KeyCode.RightControl)
        || UnityEngine.Input.GetKey(KeyCode.LeftCommand) || UnityEngine.Input.GetKey(KeyCode.RightCommand);
    bool shift = UnityEngine.Input.GetKey(KeyCode.LeftShift) || UnityEngine.Input.GetKey(KeyCode.RightShift);
    Facet.Input.HandleUndo(ctrl, shift, UnityEngine.Input.GetKeyDown(KeyCode.Z), UnityEngine.Input.GetKeyDown(KeyCode.Y));

    // The mouse wheel scrolls the page under the pointer.
    Facet.Input.TickWheel(UnityEngine.Input.mousePosition, UnityEngine.Input.mouseScrollDelta.y);
}
```

Every mod that uses Facet makes these calls. Each one is answered once per frame across all mods and all
loaded Facet versions, so a second mod's call in the same frame does no extra work and receives the first
call's answer. Call them in this order:

1. `Input.HandleEscape()`.
2. `Input.HandleUndo(ctrlOrCmd, shift, z, y)`.
3. A canvas's `PollKeys`, if your window has a [canvas](canvas.md).
4. `Menus.HandleKeys`, if your window has [menus](menus.md), and only when `PollKeys` returned false.
5. Your mod's own keys.

`Input.TickWheel` follows them, as in the example.

### Input hook return values

- **`HandleEscape`** returns true when a Facet window, popup or drag took the key, and false when nothing
  was open. While a key capture runs (a [Key row](rows.md#key-capture) waiting for a
  key), it closes nothing and returns true, because the capture cancels on that same press.
- **`HandleUndo`** returns true when it undid or redid a step for the Facet copy whose window is topmost.
  It returns false, and spends nothing, when the chord is not pressed, while a text field has focus (the
  field keeps its own undo) or while a key capture runs. During a drag it undoes nothing and returns true;
  the drag's release records the drag as one step.

When either call returns true, the key press belonged to Facet. Keep that press from your mod's own
handlers, and from the game if your mod controls the game's input, so that the game does not also pause
or undo.

## Separate the game's keys

While a Facet window is open, the player's keys are meant for the window. `Input.BlocksGameKeys` answers
whether the game should ignore the keyboard in this frame. It is true while a visible window blocks game
input (`Surface.BlocksGameInput`, on by default), in the frame in which a key closed a window, and while a
text field has focus. Check it before your mod acts on a key of its own (`ResetCamera` stands for your
mod's own code):

```csharp
if (!Facet.Input.BlocksGameKeys && UnityEngine.Input.GetKeyDown(KeyCode.R)) ResetCamera();
```

The frame rule matters for Escape: the key that closed a window is still down for the rest of that
frame, and without the check the same press would also reach the game behind the window.

## Next steps

- [Hosts and languages](hosts.md): give the host your translator, language and storage.
- [Settings window](settings-window.md): a whole window of pages, with a side rail and search, in one
  call.
- [Rows and regions](rows.md): every row, its options and what it records.
- The Gallery's source has one of every control
  ([`Gallery.cs`](https://github.com/PrismMods/Facet/blob/main/Facet.Mod/Gallery.cs)), one of every 0.2
  part ([`GalleryParts.cs`](https://github.com/PrismMods/Facet/blob/main/Facet.Mod/GalleryParts.cs)) and
  the editor parts
  ([`GalleryEditor.cs`](https://github.com/PrismMods/Facet/blob/main/Facet.Mod/GalleryEditor.cs)).
