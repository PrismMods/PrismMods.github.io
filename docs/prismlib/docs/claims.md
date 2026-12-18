# Claims

A claim records which mod currently owns a piece of game state. Each piece of state, identified by a
`StateKey`, has at most one owner at a time, and ownership is granted on a first-come, first-served basis.
A mod claims a key before it writes that state, and releases the claim when it stops.

Claims are not enforced: nothing prevents a mod from writing the state without one. Their value lies in
cooperation and in the log. PrismLib logs every claim, release and refusal, so a report such as "autoplay is
broken" can be traced to the single mod that holds the autoplay state.

## Claiming state

`ModHandle.ClaimState(key, reason)` returns a `Claim` when the key is free or already yours, and `null` when
another mod holds it. The reason is a short description that appears in the log beside the owner.

```csharp
using (var c = me.ClaimState(StateKey.EditorCamera, "camera path preview"))
{
    if (c != null) MoveEditorCamera(target);
    // When c is null, another mod owns the camera: leave it alone.
}
```

In this example the claim lasts for one write: `using` releases it when the block ends. A denied claim is
not an error. The correct response is to skip the write and continue.

## Holding a claim for a mode

A feature that stays on, such as a preview mode that controls the camera for as long as it is enabled,
holds its claim until it is switched off. Inside the [bridge class](bridge.md), the claim is stored as
`object`:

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

## The claims API

- **`ModHandle.ClaimState(key, reason)`** returns a `Claim`, or `null` when another mod holds the key.
  Claiming a key you already hold succeeds.
- **`Claim.Release()`** and **`Claim.Dispose()`** give the key back. Releasing the same `Claim` twice has
  no further effect. A key is held once per mod, not once per `Claim` object: if your mod claims a key
  twice, releasing either object releases the key.
- **`ModHandle.OwnsState(key)`** returns whether your mod holds the key. **`Claims.OwnerOf(key)`** returns
  the id of the mod that holds it, or `null` when nobody does.
- **`Claims.Held`** lists every held key with its owner.
- **`Claims.Denied`** is an event raised with the requesting mod, the key and the current owner whenever a
  claim is refused.
- **`Claims.ReleaseAll(modId)`** releases everything a mod holds. Call it when your mod shuts down or its
  master switch turns off.

For example, a mod can tell the player why a feature did not start:

```csharp
PrismLib.Claims.Denied += (asker, key, owner) =>
{
    if (asker == "MyMod") Notify($"{key} is in use by {owner}, so this feature is paused.");
};
```

## State keys

| `StateKey` | The state it stands for |
|---|---|
| `Autoplay` | `RDC.auto` |
| `NoFail` | `GCS.useNoFail` and `scrController.noFail` |
| `EditorCamera` | The editor camera's transform: panning, framing and following |
| `PathLock` | `scnEditor.lockPathEditing` |
| `EditorHud` | The editor's corner icons, control tip and placement rings |
| `GamePanels` | The game's own event and settings panels, while a mod shows a replacement |
| `GameHud` | The gameplay HUD: the no-fail badge, the progress display and the attempt counter |
| `InputCapture` | The keyboard itself, while a mod takes keys game-wide |
| `DebugPanel` | The shared [debug window](diagnostics.md): one mod draws it for all |
| `LayoutEditor` | The shared [layout editor](diagnostics.md#the-layout-editor): one mod hosts it for all |

## Input capture

A mod holds `InputCapture` while it intercepts keyboard input game-wide, for example while its settings
panel has a text field in focus. Other mods should not react to their own hotkeys during that time, because
the player is typing into that panel. Check the owner before you handle a hotkey:

```csharp
var owner = PrismLib.Claims.OwnerOf(PrismLib.StateKey.InputCapture);
if (owner != null && owner != "MyMod") return;   // another mod is receiving the keyboard
```
