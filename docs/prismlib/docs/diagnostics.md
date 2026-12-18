# Debug window and layout editor

PrismLib provides two shared tools: a debug window that shows the logs and live values of every Prism mod,
and a layout editor that moves the on-screen elements of every Prism mod. Each of them is one window for all
mods. The registry of what each mod contributes lives in `PrismLib.dll`, the window itself lives in
PrismLib.UI, and a [claim](claims.md) decides which mod draws it, so that two mods never draw identical
copies on top of each other.

## The debug window

Pressing **Alt+D** in any Prism mod opens the same window. It shows the logs and fields of every registered
mod, not only those of the mod whose key was pressed. In the Prism mods, the hosting mod also adds a
`Prism` tab that lists the loaded mods, the held claims and the key conflicts.

### Contributing a log and fields

A mod contributes a log tab with `AddLog` and a group of live values with `AddFields`:

```csharp
me.AddLog("MyModLog", () => MyLog.Tail(500), MyLog.Path, () => MyLog.Clear());
me.AddFields("Level", () => new[] {
    new KeyValuePair<string, string>("Tiles", Level.TileCount.ToString()),
    new KeyValuePair<string, string>("Speed", Level.Speed.ToString("0.##")),
});
```

The first call adds a tab that shows the newest 500 lines of the mod's log, with a button that opens the
log's folder and a button that clears it. The second adds a group named "Level" whose values are read each
time the window refreshes.

- **Every source is read on demand.** A source is a delegate that the window calls when it refreshes, so a
  tab costs nothing while the window is closed.
- **`AddLog(name, tail, path, clear)`**: `tail` returns the most recent lines, oldest first. `path` may be
  `null`; when it is set, it enables an "open folder" button. `clear` is optional and enables a "Clear"
  button.
- **`AddFields(name, read)`** adds a group of name-value pairs.
- Adding a source again under the same name replaces it.
- **`Diagnostics.Unregister(modId)`** removes a mod's sources. Call it when the mod shuts down.

### Hosting the window

One mod draws the window for all of them: the mod that holds `StateKey.DebugPanel`. It builds PrismLib.UI's
`DebugPanel` over the registered sources, answers `Diagnostics.ToggleRequested`, and calls the panel's
`Tick()` every frame. In a mod that ships PrismLib.UI, the hosting code in the bridge looks like this:

```csharp
private static object _debugClaim;
private static DebugPanel _debug;   // a PrismLib.UI type, allowed in a field of a mod that ships PrismLib.UI

[MethodImpl(MethodImplOptions.NoInlining)]
private static void HostDebugWindow(PrismLib.ModHandle me)
{
    _debugClaim = me.ClaimState(PrismLib.StateKey.DebugPanel, "shared debug window");
    if (_debugClaim == null) return;   // another mod draws the window

    _debug = new DebugPanel("Prism · Debug", DebugTabs);
    PrismLib.Diagnostics.ToggleRequested += () => _debug.Toggle();
}

[MethodImpl(MethodImplOptions.NoInlining)]
private static IEnumerable<DebugTab> DebugTabs()
{
    var tabs = new List<DebugTab>();
    foreach (var src in PrismLib.Diagnostics.Logs)
    {
        var s = src;
        tabs.Add(new DebugTab { Name = s.Owner + " · " + s.Name, Lines = s.Tail, Path = s.Path, Clear = s.Clear });
    }
    foreach (var group in PrismLib.Diagnostics.Fields)
    {
        var g = group;
        tabs.Add(new DebugTab { Name = g.Owner + " · " + g.Name, Lines = () => Pairs(g.Read()) });
    }
    return tabs;
}

private static IEnumerable<string> Pairs(IEnumerable<KeyValuePair<string, string>> pairs)
{
    foreach (var kv in pairs) yield return kv.Key + " = " + kv.Value;
}
```

`DebugPanel` takes `DebugTab`s made of plain strings and delegates, never PrismLib types, so the same panel
also works when `PrismLib.dll` is missing: a mod then shows a `DebugPanel` of its own log alone.

Any other mod that wants the window opened or closed, from its own hotkey or a "View log" button, calls
**`Diagnostics.RequestToggle()`**, and the hosting mod answers. **`Diagnostics.Changed`** is raised when a
source is added or removed.

**Fonts.** The window uses an operating-system font, and a monospace font for logs. Do not give it a mod's
`TMP_FontAsset.sourceFontFile`: that is the game's display typeface, which is hard to read as a long log and
does not align columns.

## Other mods

PrismLib also lets a mod learn about the other Prism mods that are running:

- **`Prism.IsLoaded(id, out version)`** reports whether another Prism mod is present, and which version it
  is. **`Prism.LoadedMods`** lists the ids of all of them.

    ```csharp
    if (PrismLib.Prism.IsLoaded("Sapphire", out var v))
        MyLog.Info("Sapphire " + v + " is also running.");
    ```

- **`ModHandle.ReportPointerOverUi(probe)`** tells the other mods when the pointer is over your own
  interface, and **`Prism.PointerOverModUi()`** asks every mod at once. The level editor zooms on the scroll
  wheel, so a mod that patches the zoom skips it while the pointer is over any mod's panel:

    ```csharp
    me.ReportPointerOverUi(() => MyPanel.IsOpen && MyPanel.ContainsPointer());

    // In the mod's zoom patch:
    if (PrismLib.Prism.PointerOverModUi()) return false;   // leave the wheel to the panel under the pointer
    ```

## The layout editor

The layout editor is one full-screen session in which the player moves the on-screen elements of every
Prism mod. It supports selection, dragging with edge and centre snapping, resizing from a corner, a rotation
knob that snaps to quarter turns, a nine-way anchor, numeric fields for X, Y, size and rotation, a crop mode,
and undo.

### Describing what can move

A mod describes each movable element as a `LayoutTarget`, a set of delegates. The editor reads the element's
box through them and writes the player's changes back through them; it never needs to know how the element
is drawn. In the following example, a mod draws an overlay centred on a saved point, at a saved scale:

```csharp
var s = Settings.Instance;   // the mod's own saved placement, in screen pixels
me.DescribeLayout(new[] {
    new LayoutTarget {
        Id = "overlay", Label = "Overlay",
        GetBox = () => new[] { s.x, s.y, OverlayWidth * s.scale, OverlayHeight * s.scale },
        MoveTo = (x, y) => { s.x = x; s.y = y; s.Save(); },
        GetScale = () => s.scale,
        SetScale = v => { s.scale = v; s.Save(); },
        MinScale = 0.5f, MaxScale = 2f,
        GetRotation = () => s.angle,                     // optional
        SetRotation = a => { s.angle = a; s.Save(); },
    },
});
```

`GetBox` returns the centre and the size of the element on screen, `{ centre x, centre y, width, height }`.
`MoveTo` receives the new centre. The mod draws the overlay from these saved values every frame, so the
change appears as the player drags.

- **Required:** `Id`, `GetBox`, `MoveTo`, `GetScale` and `SetScale`. A target that lacks one of them is
  skipped.
- **Optional pairs:** rotation (`GetRotation`, `SetRotation`), anchor (`GetAnchor`, `SetAnchor`, and
  `GetAnchorClosest`, `SetAnchorClosest`) and crop (`GetCrop`, `SetCrop`). `MinScale` and `MaxScale` default
  to 0.1 and 4.
- **Conventions.** Positions are screen pixels with the origin at the bottom left, as in Unity's screen
  space. The box is the size before rotation. Angles are degrees, counter-clockwise. Anchors are numbered 0
  to 8 in reading order from the top left. A crop is `{left, bottom, right, top}`, the fraction trimmed from
  each edge.
- **Boxes are read every frame** and never cached, so they follow any change your mod makes itself. If a
  target's mod has gone away, the target is hidden and the problem is logged once.
- **`DescribeLayout` replaces** the mod's previous list, in the same way as `DescribeSettings`.

### Opening the editor

Any mod opens the editor with **`Layout.RequestOpen(modId)`**, which opens it on that mod's tab, or with
**`Layout.RequestOpen()`**, which opens it on the tab of every mod's targets. The mod that holds `StateKey.LayoutEditor` hosts
PrismLib.UI's `LayoutEditor`: it opens the editor on `Layout.OpenRequested`, calls `Reload()` on
`Layout.Changed`, and calls `Tick()` every frame.

For example, a button on the mod's own settings page opens the editor on the mod's elements:

```csharp
[MethodImpl(MethodImplOptions.NoInlining)]
internal static void EditLayout() => PrismLib.Layout.RequestOpen("MyMod");
```

When the mod shuts down, call **`Layout.Unregister(modId)`**, together with `Diagnostics.Unregister(modId)`.
