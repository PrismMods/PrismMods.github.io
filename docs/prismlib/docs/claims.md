# Claims

A claim records which mod owns a piece of game state. A piece of state has one owner at a time,
granted first come, first served.

```csharp
using (var c = me.ClaimState(StateKey.EditorCamera, "camera path preview"))
    if (c != null) { /* write the camera */ }
```

- **`ModHandle.ClaimState(key, reason)`** returns a `Claim`, or `null` when another mod holds the key.
  On `null`, leave that state alone. The reason shows in the log beside the owner.
- **Asking again for a key you hold** succeeds. A `Claim` is `IDisposable`: `Dispose()` or `Release()`
  gives it back. Hold one for as long as you write the state (a mode that stays on), or scope it with
  `using` for one write.
- **`ModHandle.OwnsState(key)`** and **`Claims.OwnerOf(key)`** say who holds a key (`null`: nobody).
- **`Claims.Held`** lists every held key and its owner; **`Claims.Denied`** is raised with the asker, the
  key and the owner whenever a claim is refused.
- **`Claims.ReleaseAll(modId)`** drops everything a mod holds: call it when your mod shuts down or its
  master switch goes off.

Claims are not enforced: a mod can still write the state directly. They let mods cooperate, and the log
records every claim, release and refusal, which turns "autoplay is broken" into one line naming the mod
that holds it.

## State keys

| `StateKey` | The state |
|---|---|
| `Autoplay` | `RDC.auto` |
| `NoFail` | `GCS.useNoFail` and `scrController.noFail` |
| `EditorCamera` | The editor camera's transform: panning, framing, following |
| `PathLock` | `scnEditor.lockPathEditing` |
| `EditorHud` | The editor's corner icons, control tip and placement rings |
| `GamePanels` | The game's own event and settings panels, while a mod shows a replacement |
| `GameHud` | The gameplay HUD: the no-fail badge, progress, the attempt counter |
| `InputCapture` | The keyboard itself, while a mod takes keys game-wide |
| `DebugPanel` | The shared [debug window](diagnostics.md): one mod draws it for all |
| `LayoutEditor` | The shared [layout editor](diagnostics.md#the-layout-editor): one mod hosts it for all |

## Input capture

A mod holds `InputCapture` while it intercepts keyboard input game-wide, for example while its settings
panel is open. In your hotkey handling, skip your hotkeys while another mod holds it:

```csharp
var owner = PrismLib.Claims.OwnerOf(PrismLib.StateKey.InputCapture);
if (owner != null && owner != "MyMod") return;   // someone else is typing
```
