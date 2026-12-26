# Debug Window and Layout Editor

PrismLib provides two shared tools. The debug window shows the logs and values of every Prism mod. The layout editor
moves the on-screen elements of every Prism mod. Each tool is one window for all mods: a [claim](claims.md) decides
which mod draws it, so that two mods never draw the same window.

## Debug Window

![The Prism · Debug window on a log tab, with seven numbered parts](assets/debug-window.webp)

1. One tab for each log and each group of fields, named `owner · name`.
2. The search box, which filters the lines of the open tab.
3. The lines of the log, oldest first.
4. Shows or hides the line numbers.
5. Shows or hides the lines marked `[dbg]`.
6. Empties the log. Present when the log has a clear action.
7. Opens the folder of the log. Present when the log has a path.

The window shows the logs and fields of every registered mod. Alt+D opens it by default; see [Prism Mod Shortcuts](keys.md#prism-mod-shortcuts).
The mod that hosts the window also adds a `Prism` tab, which lists the loaded mods, the held claims and the key conflicts.

### Contribute a Log and Fields

A mod contributes a log with `AddLog` and a group of live values with `AddFields`:

```csharp
me.AddLog("MyModLog", () => MyLog.Tail(500), MyLog.Path, () => MyLog.Clear());
me.AddFields("Level", () => new[] {
    new KeyValuePair<string, string>("Tiles", Level.TileCount.ToString()),
    new KeyValuePair<string, string>("Speed", Level.Speed.ToString("0.##")),
});
```

The first call adds a tab with the newest 500 lines of the log. The second adds a group named "Level" whose values are read
each time the window refreshes.

| Method | Parameters |
|---|---|
| `AddLog(name, tail, path, clear)` | `tail` returns the most recent lines, oldest first. `path` may be `null`; when set, it enables an "open folder" button. `clear` is optional and enables a "Clear" button. |
| `AddFields(name, read)` | `read` returns name-value pairs. |

Each source is a delegate that the window calls on refresh, so an unopened window costs nothing. Adding a source under a
name that is already used replaces it. `Diagnostics.Unregister(modId)` removes a mod's sources at shutdown.

### Host the Window

One mod draws the window for all mods: the mod that holds `StateKey.DebugPanel`. It builds PrismLib.UI's `DebugPanel` over
the registered sources, answers `Diagnostics.ToggleRequested`, and calls the panel's `Tick()` every frame:

```csharp
private static object _debugClaim;
private static DebugPanel _debug;   // a PrismLib.UI type: allowed in a field of a mod that ships PrismLib.UI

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

- `DebugPanel` takes tabs made of strings and delegates, never PrismLib types. A mod without PrismLib.dll can therefore
  show its own log in a `DebugPanel`.
- Any mod opens or closes the window with **`Diagnostics.RequestToggle()`**, and the hosting mod answers it.
- **`Diagnostics.Changed`** is raised when a source is added or removed.
- The window uses an operating-system font, with a monospace font for logs. Do not pass a mod's `TMP_FontAsset.sourceFontFile`: it is the game's display typeface, which is hard to read in a long log.

## Detect Other Prism Mods

- **`Prism.IsLoaded(id, out version)`** reports whether another Prism mod is present and its version. **`Prism.LoadedMods`** lists the ids of the loaded mods.

    ```csharp
    if (PrismLib.Prism.IsLoaded("Sapphire", out var v))
        MyLog.Info("Sapphire " + v + " is also running.");
    ```

- **`ModHandle.ReportPointerOverUi(probe)`** tells the other mods when the pointer is over your interface, and
  **`Prism.PointerOverModUi()`** asks all mods at once. Use it to leave the scroll wheel to a panel:

    ```csharp
    me.ReportPointerOverUi(() => MyPanel.IsOpen && MyPanel.ContainsPointer());

    // In the mod's zoom patch:
    if (PrismLib.Prism.PointerOverModUi()) return false;   // leave the wheel to the panel under the pointer
    ```

## Layout Editor

The layout editor is one full-screen session in which the player moves, resizes, rotates, anchors and crops the
elements of every mod. Snapping and undo are included.

### Movable Elements

A mod describes each movable element as a `LayoutTarget`, a set of delegates. The editor reads the box through them and
writes the player's changes back through them. The example describes an overlay centered on a saved point, at a saved scale:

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
        GetRotation = () => s.angle,                    // optional pair
        SetRotation = a => { s.angle = a; s.Save(); },
    },
});
```

| Members | Required or optional | Notes |
|---|---|---|
| `Id`, `GetBox`, `MoveTo`, `GetScale`, `SetScale` | Required | A target without one of them is skipped. |
| `GetRotation`, `SetRotation` | Optional pair | Rotation in degrees. |
| `GetAnchor`, `SetAnchor`, `GetAnchorClosest`, `SetAnchorClosest` | Optional pairs | `SetAnchor` keeps the on-screen position. |
| `GetCrop`, `SetCrop` | Optional pair | Crop of the source. |
| `MinScale`, `MaxScale` | Optional | Default 0.1 and 4. |

- **Units.** Positions are screen pixels with the origin at the bottom left. `GetBox` returns `{ center x, center y, width, height }`
  with the size before rotation. `MoveTo` receives the new center.
- **Anchors** are numbered 0 to 8 in reading order from the top left. **Crop** is `{left, bottom, right, top}`, the fraction
  trimmed from each edge.
- Boxes are read every frame, so changes that the mod makes itself are followed. If a target's mod has gone, the target is
  hidden and the problem is logged once.
- **`DescribeLayout`** replaces the mod's previous list, as [`DescribeSettings`](settings.md#describe-settings) does.

### Open the Editor

**`Layout.RequestOpen(modId)`** opens the editor on one mod's tab. **`Layout.RequestOpen()`** opens it on all targets. The
mod that holds `StateKey.LayoutEditor` hosts PrismLib.UI's `LayoutEditor`. It opens the editor on `Layout.OpenRequested`,
calls `Reload()` on `Layout.Changed`, and calls `Tick()` every frame.

A button on the mod's own settings page can open the editor on the mod's elements:

```csharp
[MethodImpl(MethodImplOptions.NoInlining)]
internal static void EditLayout() => PrismLib.Layout.RequestOpen("MyMod");
```

At shutdown, call `Layout.Unregister(modId)` and `Diagnostics.Unregister(modId)`.
