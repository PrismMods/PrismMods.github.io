# Keys

The key registry records which mods want which hotkey, so overlaps can be reported in the log and in
settings.

```csharp
me.BindKey("quickchart.edit", (int)KeyCode.U, KeyMods.None, "Edit event parameters");
foreach (var other in Keys.Wanting((int)KeyCode.U, KeyMods.None, "Sapphire")) { /* warn */ }
```

Registering a key never stops another mod from using it: two mods may share a key on purpose. The
registry makes the overlap visible.

- **`ModHandle.BindKey(id, keyCode, mods, label)`** registers or replaces your binding `id`. `keyCode` is
  Unity's `KeyCode` as an `int` (`PrismLib.dll` does not reference Unity); `label` is what a person reads.
  Register again whenever the player rebinds.
- **`KeyMods`** is a set of flags: `None`, `Shift`, `Ctrl`, `Alt`, `Cmd`.
- **`Keys.Wanting(keyCode, mods, ignoreOwner)`** lists the bindings on a chord, skipping one owner
  (usually yourself). **`Keys.Conflicts()`** lists every overlapping pair, and **`Keys.Conflict`** is
  raised with the newcomer and the incumbent when a registration overlaps.
- **`Keys.All`** lists every binding. **`Keys.Unregister(modId)`** drops a mod's bindings.
- **`Keys.KeyName`** turns a key code into a name for messages; a mod that references Unity can set it
  to `i => ((KeyCode)i).ToString()`.

## Chords the Prism mods use

The game's level editor owns the Ctrl chords (Ctrl+S saves the level), so Prism chords are **Alt+key**:

| Chord | Opens |
|---|---|
| Alt+D | The shared [debug window](diagnostics.md) |
| Alt+P | Prism · Settings, every mod's described settings |
| Alt+T | Topaz's menu |
| Alt+C | CamDisplay's menu |

Pick a free letter for your own menu, and register it, so a clash shows up.

## Reading Alt chords on a Mac

On macOS, Unity's `Input` drops some letters while Option is held, and which ones depends on the key:
Option+D can arrive while Option+K never does. Read an Alt chord's letter through PrismLib.UI's
`MacKeys`, which asks the window server on a Mac and falls back to `Input` elsewhere:

```csharp
bool alt = MacKeys.Held(KeyCode.LeftAlt) || MacKeys.Held(KeyCode.RightAlt);
if (alt && MacKeys.Down(KeyCode.D)) ToggleDebug();
```

`MacKeys.Down` is a rising edge: poll it **every frame**, or it misses presses. It respects the
[input gate](ui.md#the-input-gate). `MacKeys` is newer than some PrismLib.UI copies still in the wild,
so call it behind a NoInlining method and a `catch`, and fall back to `Input` (see
[the bridge class](bridge.md#prismlibui-is-different-mostly)).
