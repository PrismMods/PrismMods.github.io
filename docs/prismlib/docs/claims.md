# Claims

A claim records which mod owns a piece of game state. Each state key has at most one owner, granted first come, first
served. A mod claims a key before it writes that state, and releases the claim when it stops.

Claims are not enforced: nothing prevents a mod from writing the state without one. PrismLib logs every claim, release
and refusal, so a report such as "autoplay is broken" traces to the mod that holds the state.

## Claim State

`ModHandle.ClaimState(key, reason)` returns a `Claim` when the key is free or already held by your mod, and `null` when
another mod holds it. `reason` is a short description that appears in the log.

```csharp
using (var c = me.ClaimState(StateKey.EditorCamera, "camera path preview"))
{
    if (c != null) MoveEditorCamera(target);   // null: another mod owns the camera; leave it alone
}
```

`using` releases the claim when the block ends. A denied claim is not an error: skip the write and continue.

## Hold a Claim for a Mode

A feature that stays on, such as a preview that controls the camera while enabled, holds its claim until it is switched
off. Inside the [bridge class](bridge.md), the claim is stored as `object`:

```csharp
private static object _camera;

[MethodImpl(MethodImplOptions.NoInlining)]
internal static bool BeginPreview()
{
    var me = (PrismLib.ModHandle)_me;
    _camera = me.ClaimState(PrismLib.StateKey.EditorCamera, "camera path preview");
    return _camera != null;   // false: another mod has the camera, so the preview does not start
}

[MethodImpl(MethodImplOptions.NoInlining)]
internal static void EndPreview()
{
    ((PrismLib.Claim)_camera)?.Release();
    _camera = null;
}
```

## Claims API

| Member | Description |
|---|---|
| `ModHandle.ClaimState(key, reason)` | Returns a `Claim`, or `null` when another mod holds the key. Claiming a key you hold succeeds. |
| `ModHandle.OwnsState(key)` | `true` when your mod holds the key. |
| `Claim.Release()`, `Claim.Dispose()` | Give the key back. A second call has no effect. |
| `Claims.OwnerOf(key)` | The id of the mod that holds the key, or `null`. |
| `Claims.Held` | Every held key with its owner. |
| `Claims.Denied` | Raised with the asking mod, the key and the current owner whenever a claim is refused. |
| `Claims.ReleaseAll(modId)` | Releases everything the mod holds. Call it at shutdown. |

A mod holds each key once. Claiming a key again from the same mod returns a new `Claim` for the same key, and releasing
either object releases it.

For example, a mod can tell the player why a feature did not start:

```csharp
PrismLib.Claims.Denied += (asker, key, owner) =>
{
    if (asker == "MyMod") Notify($"{key} is in use by {owner}, so this feature is paused.");
};
```

## State Keys

| `StateKey` | Game state |
|---|---|
| `Autoplay` | `RDC.auto` |
| `NoFail` | `GCS.useNoFail` and `scrController.noFail` |
| `EditorCamera` | The editor camera's transform: panning, framing and following |
| `PathLock` | `scnEditor.lockPathEditing` |
| `EditorHud` | The editor's corner icons, control tip and placement rings |
| `GamePanels` | The game's own event and settings panels, while a mod shows a replacement |
| `GameHud` | The gameplay HUD: the no-fail badge, the progress display and the attempt counter |
| `InputCapture` | The keyboard, while a mod takes keys game-wide |
| `DebugPanel` | The shared [debug window](diagnostics.md#debug-window): one mod draws it for all |
| `LayoutEditor` | The shared [layout editor](diagnostics.md#layout-editor): one mod hosts it for all |

## Input Capture

A mod holds `InputCapture` while it takes keyboard input game-wide, for example while its settings panel has a text
field in focus. Other mods check the owner before they handle a hotkey:

```csharp
var owner = PrismLib.Claims.OwnerOf(PrismLib.StateKey.InputCapture);
if (owner != null && owner != "MyMod") return;   // another mod is receiving the keyboard
```
