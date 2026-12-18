# Debug window and layout editor

Both are one window for every Prism mod: the registry lives in `PrismLib.dll`, the window in
PrismLib.UI, and a [claim](claims.md) decides which mod draws it, so two mods never stack identical
copies.

## The debug window

**Alt+D** in every Prism mod opens the same window. It shows every registered mod's log and fields, not
only those of the mod whose key was pressed, and a `Prism` tab lists the loaded mods, the held claims and
the key conflicts.

```csharp
me.AddLog("MyModLog", () => MyLog.Tail(500), MyLog.Path);          // a tab with the newest lines
me.AddFields("Level", () => new[] {
    new KeyValuePair<string, string>("Tiles", Level.TileCount.ToString()),
    new KeyValuePair<string, string>("Speed", Level.Speed.ToString("0.##")),
});
```

- **Everything is pulled.** A source is a delegate the window calls when it refreshes, so a tab costs
  nothing while nobody is looking.
- **`AddLog(name, tail, path, clear)`**: `tail` returns the most recent lines, newest last; `path` (may be
  null) backs an "open folder" button and `clear` (optional) a "Clear" button.
  **`AddFields(name, read)`** adds a group of name-value pairs. Adding a name again replaces it.
- **Who draws it.** Every mod polls Alt+D; the holder of `StateKey.DebugPanel` builds PrismLib.UI's
  `DebugPanel` over `Diagnostics.Logs` and `Diagnostics.Fields` and subscribes to
  `Diagnostics.ToggleRequested`. Any other mod that wants it open (its own hotkey, a "View log" button)
  calls **`Diagnostics.RequestToggle()`**. `Diagnostics.Changed` is raised when a source is added or
  dropped.
- **Without PrismLib**, a mod falls back to a `DebugPanel` of its own log alone. `DebugPanel` takes
  `DebugTab`s of plain strings and delegates, never PrismLib types, so it works either way.
- **Fonts.** The window uses an OS font, and a monospace for logs. Do not hand it a mod's
  `TMP_FontAsset.sourceFontFile`: that is the game's display face, unreadable as a wall of log text, and
  its columns do not line up.

## Other mods

- **`Prism.IsLoaded(id, out version)`** says whether another Prism mod is present, and which version.
  **`Prism.LoadedMods`** lists them.
- **`ModHandle.ReportPointerOverUi(probe)`** tells the others when the pointer is over your own
  interface, and **`Prism.PointerOverModUi()`** asks every mod at once. The editor zooms on the scroll
  wheel, so a mod that patches the zoom stands down while any mod's panel is under the pointer.

## The layout editor

One full-screen session for moving every Prism mod's on-screen elements: select, drag with edge and
centre snapping, resize from a corner, a rotation knob that snaps to quarter turns, a nine-way anchor,
X, Y, size and rotation fields, a crop mode, and undo.

A mod describes what can move as `LayoutTarget`s, plain delegates:

```csharp
me.DescribeLayout(new[] {
    new LayoutTarget {
        Id = "cam", Label = "Camera",
        GetBox = () => new[] { Cam.X, Cam.Y, Cam.Width, Cam.Height },   // centre x, centre y, width, height
        MoveTo = (x, y) => Cam.MoveCentre(x, y),
        GetScale = () => Cam.Scale, SetScale = s => Cam.Scale = s,
        GetRotation = () => Cam.Angle, SetRotation = a => Cam.Angle = a,   // optional
    },
});
```

- **Required:** `Id`, `GetBox`, `MoveTo`, `GetScale` and `SetScale`; a target missing one is skipped.
  **Optional pairs:** rotation, anchor (`GetAnchor`/`SetAnchor`, and `GetAnchorClosest`/`SetAnchorClosest`),
  and crop. `MinScale` and `MaxScale` default to 0.1 and 4.
- **Conventions:** screen pixels, origin bottom-left (Unity's screen space); the box is the size before
  rotation; degrees counter-clockwise; anchors 0-8 in reading order from the top-left; crop is
  `{left, bottom, right, top}`, the fraction trimmed from each edge.
- **Boxes are read every frame**, never cached, so they can follow your own layout. A target whose mod
  went away is hidden and reported once.
- **`DescribeLayout` replaces** the mod's previous list, like `DescribeSettings`.
- **Opening it.** Any mod calls `Layout.RequestOpen(modId)` (or `RequestOpen()` for every mod's targets).
  The holder of `StateKey.LayoutEditor` hosts PrismLib.UI's `LayoutEditor`: it opens it on
  `Layout.OpenRequested`, calls `Reload()` on `Layout.Changed` and `Tick()` every frame.
- **On shutdown** call `Layout.Unregister(modId)`, beside `Diagnostics.Unregister(modId)`.
