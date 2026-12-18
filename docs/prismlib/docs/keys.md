# Keys

The key registry records which mods want which hotkey, so that an overlap between two mods is reported in
the log and can be shown in settings. Overlaps are detected only between bindings of different mods; the
game's own keys are not in the registry.

Registering a key never prevents another mod from using it. Two mods may share a key deliberately, and the
registry does not judge whether an overlap is intended. Its purpose is to make every overlap visible.

## Registering a binding

`ModHandle.BindKey(id, keyCode, mods, label)` registers a binding, or replaces the mod's earlier binding
with the same `id`:

```csharp
me.BindKey("quickchart.edit", (int)KeyCode.U, KeyMods.None, "Edit event parameters");
```

- **`id`** identifies the binding within your mod, for example `quickchart.edit`.
- **`keyCode`** is Unity's `KeyCode` converted to `int`. `PrismLib.dll` does not reference Unity, so it
  cannot take the enum itself.
- **`mods`** is a combination of `KeyMods` flags: `None`, `Shift`, `Ctrl`, `Alt` and `Cmd`. Combine them
  with `|`, for example `KeyMods.Ctrl | KeyMods.Shift`.
- **`label`** is the description a person reads in the log and in settings.

Register the binding again whenever the player changes it, so the registry always holds the current key.
Register the keys your mod takes over from the game as well, not only new ones: another mod that uses the
same game key then learns of the overlap.

## Finding overlaps

Before you assign a key, you can ask which other bindings already use it. `Keys.Wanting` lists them,
skipping the owner you name (usually your own mod):

```csharp
foreach (var other in Keys.Wanting((int)KeyCode.U, KeyMods.None, "MyMod"))
    MyLog.Info($"U is also bound by {other.Owner} ({other.Label})");
```

To react when any mod registers an overlapping binding, subscribe to `Keys.Conflict`. It is raised with the
newly registered binding and the binding it overlaps:

```csharp
PrismLib.Keys.KeyName = code => ((KeyCode)code).ToString();   // readable key names in messages
PrismLib.Keys.Conflict += (newcomer, incumbent) =>
    MyLog.Info($"Key conflict: {newcomer} overlaps {incumbent}");
```

With `KeyName` set, a `KeyBinding` prints as its owner, id and chord, for example
`Sapphire:quickchart.edit [U]`.

## The keys API

- **`ModHandle.BindKey(id, keyCode, mods, label)`** registers or replaces a binding and returns it as a
  `KeyBinding`, which carries `Owner`, `Id`, `KeyCode`, `Mods` and `Label`.
- **`Keys.Wanting(keyCode, mods, ignoreOwner)`** lists the bindings on one chord, skipping one owner.
- **`Keys.Conflicts()`** lists every overlapping pair of bindings.
- **`Keys.Conflict`** is raised with the newcomer and the incumbent when a registration overlaps.
- **`Keys.All`** lists every binding. **`Keys.Unregister(modId)`** removes all of a mod's bindings; call it
  when the mod shuts down.
- **`Keys.KeyName`** converts a key code into a name for messages. A mod that references Unity can set it
  to `code => ((KeyCode)code).ToString()`.

## Chords the Prism mods use

The game's level editor uses the Ctrl chords (Ctrl+S saves the level), so the Prism mods use **Alt+key**:

| Chord | Opens |
|---|---|
| Alt+D | The shared [debug window](diagnostics.md) |
| Alt+P | Prism · Settings, the described settings of every mod |
| Alt+T | Topaz's menu |
| Alt+C | CamDisplay's menu |

Choose a free letter for your own menu, and register it, so that a clash is reported:

```csharp
me.BindKey("menu.open", (int)KeyCode.M, KeyMods.Alt, "Open the My Mod menu");
```

## Reading Alt chords on a Mac

On macOS, Unity's `Input` class drops some letters while Option is held, and which letters it drops
depends on the key: Option+D can arrive while Option+K never does. Read the letter of an Alt chord through
PrismLib.UI's `MacKeys`, which asks the macOS window server for the key state on a Mac and falls back to
`Input` on other systems:

```csharp
void Update()
{
    bool alt = MacKeys.Held(KeyCode.LeftAlt) || MacKeys.Held(KeyCode.RightAlt);
    bool d = MacKeys.Down(KeyCode.D);   // poll every frame, whether or not Alt is held
    if (alt && d) ToggleDebug();
}
```

`MacKeys.Down` reports a rising edge, the frame on which the key went down. It compares the current state
with the previous frame's, so it must be polled **every frame**, or it misses presses. It also respects the
[input gate](ui.md#the-input-gate).

`MacKeys` is newer than some PrismLib.UI copies that players still have installed. Call it through a
`NoInlining` method inside a `try`/`catch`, and fall back to `Input`; the
[bridge page](bridge.md#prismlibui-is-different-mostly) shows a complete example.
