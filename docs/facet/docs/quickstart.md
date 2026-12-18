# Use it from a mod

A mod makes one `Host`, builds a `Surface` and a `Window` on it, fills the window with rows bound to its
own data, and hands Facet the keyboard and the wheel once a frame.

```csharp
using Facet;
using UnityEngine;

static readonly Host Host = Host.Create("MyMod");

class Settings { public bool Enabled; }
static Settings Cfg = new Settings();

static void Open()
{
    var surface = new Surface(Host, "MyModWindow", Layer.Window);
    var window = new Window(surface.Root, "main", "My Mod", new Rect(120, 80, 480, 320));
    Controls.Toggle(window.Body, "Enabled", Bind.To(() => Cfg.Enabled, v => Cfg.Enabled = v));
}

// Every frame, from your mod's update: Escape closes the topmost window, Ctrl+Z undoes, and the wheel
// is polled because a runtime panel does not reliably receive WheelEvent. Each is answered once per
// frame across every mod and Facet version, so every mod can call them.
static void Update()
{
    if (UnityEngine.Input.GetKeyDown(KeyCode.Escape)) Facet.Input.HandleEscape();
    bool ctrl = UnityEngine.Input.GetKey(KeyCode.LeftControl) || UnityEngine.Input.GetKey(KeyCode.RightControl)
        || UnityEngine.Input.GetKey(KeyCode.LeftCommand) || UnityEngine.Input.GetKey(KeyCode.RightCommand);
    bool shift = UnityEngine.Input.GetKey(KeyCode.LeftShift) || UnityEngine.Input.GetKey(KeyCode.RightShift);
    Facet.Input.HandleUndo(ctrl, shift, UnityEngine.Input.GetKeyDown(KeyCode.Z), UnityEngine.Input.GetKeyDown(KeyCode.Y));
    Facet.Input.TickWheel(UnityEngine.Input.mousePosition, UnityEngine.Input.mouseScrollDelta.y);
}
```

The getter is re-read on every refresh, so replacing `Cfg` wholesale (a profile switch) shows through.
The host also owns the game's side of input: skip the game's keys while `Facet.Input.BlocksGameKeys`
(a window blocks game input, the Escape that just closed a window is still down, or a text field has focus).

A host's per-frame key order is `Input.HandleEscape`, `Input.HandleUndo`, a canvas's `PollKeys`, then
`Menus.HandleKeys` only when `PollKeys` returned false, then its own keys. `HandleUndo(ctrlOrCmd, shift, z, y)`
undoes on Ctrl+Z and redoes on Ctrl+Shift+Z or Ctrl+Y, for the Facet copy whose window is topmost; a second
host polling the same chord in that frame undoes nothing more and gets the first answer. It returns false,
spending nothing, without the chord, while a text field has focus (the field keeps its own undo) or while a
key capture runs; mid-drag it undoes nothing and returns true, and the release records the drag as one step.
When `HandleUndo` returns true, keep Ctrl+Z and Ctrl+Y from the game this frame, as with `HandleEscape`'s
return: the press was an undo, so the game must not undo too.
While a key capture runs, `HandleEscape` takes no window action and returns true: the capture's own poll
(`Input.ReadChord` gives `Input.ChordCancel`) cancels on the same press. A Key row's cancel spends that frame's
Escape too, so no window closes on it whether the capture's poll or a host's `HandleEscape` runs first.
[`Facet.Mod/Gallery.cs`](https://github.com/PrismMods/Facet/blob/main/Facet.Mod/Gallery.cs) has one of every control, [`Facet.Mod/GalleryParts.cs`](https://github.com/PrismMods/Facet/blob/main/Facet.Mod/GalleryParts.cs) one of every 0.2 part, and
[`Facet.Mod/GalleryEditor.cs`](https://github.com/PrismMods/Facet/blob/main/Facet.Mod/GalleryEditor.cs) the editor parts, a page each.

## Next

- [Hosts and languages](hosts.md): give the host your log, translator, language and storage.
- [Settings window](settings-window.md): a whole window of pages, with a rail and search, in one call.
- [Rows and regions](rows.md): every row and what it records.
