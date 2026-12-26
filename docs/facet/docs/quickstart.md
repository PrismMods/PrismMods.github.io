# Use It from a Mod

This page builds a mod window that opens on a key, edits three settings, supports undo and closes on Escape. It uses
Facet's runtime UI Toolkit, so reference the DLL as described in [Install and Reference](install.md) first.

## 1. Create a Host

A **host** is how Facet reaches your mod: it logs, translates text, stores window positions and takes colors
from it. Create one host per mod, once, and keep it in a static field:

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

The name identifies your mod, and two mods must not share one. [Hosts and Languages](hosts.md) lists every option.

## 2. Open a Window

A **surface** is one UI Toolkit panel, drawn on a `Layer`. A **window** is the frame inside it, with a title bar, a
close button, a resize grip and a `Body` for your content. The following code builds both on first use, and shows
the existing surface afterwards:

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

- The window id (`"main"`) is the key under which Facet stores the window's position and size. A stored position
  overrides the rect.
- Hide a surface with `Surface.Visible`. Do not use `GameObject.SetActive`: UI Toolkit then rebuilds the panel on
  the next show, and it appears empty.

## 3. Add Rows Bound to Your Settings

A **row** is a label and a control, connected to data through a `Bind`. Facet calls the getter on every refresh and
the setter on each change. See [Rows](rows.md).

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

Each change is an undo step. The labels are English keys, which the host translates.

The window now looks like this:

![A window titled My Mod with a switch, a slider and a text field](assets/window.webp){ width="480" }

## 4. Call Facet Every Frame

Facet does not read the keyboard or the mouse wheel itself. Call the input hooks from your mod's per-frame update:

```csharp
static void Update()
{
    // F8 opens and closes the window, unless a Facet text field has focus.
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

Call the hooks in this order. Facet answers each key once per frame across all mods, so a second mod's call in the same
frame receives the first answer.

1. `Input.HandleEscape()`.
2. `Input.HandleUndo(ctrlOrCmd, shift, z, y)`.
3. A canvas's `PollKeys`, if the window has a [canvas](canvas.md).
4. `Menus.HandleKeys`, if the window has [menus](menus.md), and only when `PollKeys` returned false.
5. Your mod's own keys.

`HandleEscape` and `HandleUndo` return true when Facet used the key press. Keep that press away from your own
handlers and, if your mod controls the game's input, from the game.

- **`HandleEscape`** returns true when a Facet window, popup or drag took the key. During a key capture it closes
  nothing and returns true.
- **`HandleUndo`** returns true when it undid or redid a step. It returns false, and spends nothing, when the chord is
  not pressed, while a text field has focus, or while a key capture runs.

### Game Key Blocking

While a visible window blocks game input (`Surface.BlocksGameInput`, on by default), `Input.BlocksGameKeys` is true.
It is also true in the frame in which a key closed a window, and while a text field has focus. Check it before a key
of your own:

```csharp
if (!Facet.Input.BlocksGameKeys && UnityEngine.Input.GetKeyDown(KeyCode.R)) ResetCamera();
```

Without this check, the Escape that closes a window would also reach the game behind it.
