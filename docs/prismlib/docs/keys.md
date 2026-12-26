# Keys

The key registry records which mods bind which hotkey, so that an overlap is reported in the log and in settings. The
registry checks only bindings of different mods; the game's own keys are not in it.

Registration does not block a key. Two mods may share a key on purpose, and the registry only makes the overlap visible.

## Register a Binding

`ModHandle.BindKey(id, keyCode, mods, label)` registers a binding, or replaces the mod's earlier binding with the same `id`:

```csharp
me.BindKey("quickchart.edit", (int)KeyCode.U, KeyMods.None, "Edit event parameters");
```

| Parameter | Type | Meaning |
|---|---|---|
| `id` | `string` | Identifies the binding within the mod, for example `quickchart.edit`. |
| `keyCode` | `int` | Unity's `KeyCode`, converted to `int`. `PrismLib.dll` does not reference Unity. |
| `mods` | `KeyMods` | A combination of `None`, `Shift`, `Ctrl`, `Alt` and `Cmd`, joined with `|`. |
| `label` | `string` | The description shown in the log and in settings. |

The method returns the binding as a `KeyBinding`. Register the binding again when the player changes it. Register the
game keys that your mod takes over as well, so that another mod using the same key learns of the overlap.

## Find Overlaps

`Keys.Wanting` lists the bindings on one chord, skipping the owner named (usually your own mod):

```csharp
foreach (var other in PrismLib.Keys.Wanting((int)KeyCode.U, KeyMods.None, "MyMod"))
    MyLog.Info($"U is also bound by {other.Owner} ({other.Label})");
```

To react when any mod registers an overlapping binding, subscribe to `Keys.Conflict`. Set `Keys.KeyName` first so that
messages show key names:

```csharp
PrismLib.Keys.KeyName = code => ((KeyCode)code).ToString();
PrismLib.Keys.Conflict += (newcomer, incumbent) =>
    MyLog.Info($"Key conflict: {newcomer} overlaps {incumbent}");
```

With `KeyName` set, a `KeyBinding` prints as its owner, id and chord, for example `Sapphire:quickchart.edit [U]`.

Several mods bind the shared windows, under the ids `SettingsPanelPrism` and `DebugPanel`. Bindings that share one of these
ids do not overlap.

## Let the Player Choose

`Keys.Choose(slot, chord)` saves the player's choice in `PrismLib.Config` and moves every binding of that slot to it.
A mod's binding is stored under `keys.<mod id>.<binding id>`. The shared windows use `Keys.SettingsWindow` and
`Keys.DebugWindow`.

```csharp
bool taken = PrismLib.Keys.Choose("keys.MyMod.menu.open", "Ctrl+Shift+F5");
```

`Choose` returns `false` and changes nothing when the text is not a shortcut, when another binding has the same chord,
or when the chord is a key alone or with Shift only, other than F1 to F15. Such a key would open the window while the
player types. PrismLib reads the key of the text through [`Keys.KeyName`](#find-overlaps), so set that function first.

## Customizable Shortcuts

[`bootstrap/PrismShortcut.cs`](https://github.com/PrismMods/PrismLib/blob/main/bootstrap/PrismShortcut.cs) reads a
shortcut from text such as `Alt+M`. Copy it into the mod unchanged. It needs no PrismLib, so the shortcut works when
the player has none:

```csharp
// The first text is the preset. The function returns the player's choice, or null.
static readonly PrismShortcut MenuKey = new PrismShortcut("Alt+M", () => settings.MenuKey);

void Update()
{
    if (MenuKey.Pressed()) ToggleMenu();   // ask every frame, before any early return
}
```

- **`Pressed()`** is `true` in the frame in which the key goes down with exactly the stored modifiers held.
- **`Shown`** is the text for the player: `Option + M` on a Mac.

Describe the shortcut as a `SettingKind.Shortcut` entry, as [Settings](settings.md#describe-settings) shows. The player
then gets one row that takes the key and its modifiers in a single press.

## Keys API

| Member | Description |
|---|---|
| `ModHandle.BindKey(id, keyCode, mods, label)` | Registers or replaces a binding and returns a `KeyBinding`. |
| `KeyBinding` | Carries `Owner`, `Id`, `KeyCode`, `Mods` and `Label`. |
| `Keys.Wanting(keyCode, mods, ignoreOwner)` | Lists the bindings on one chord, skipping one owner. |
| `Keys.Conflicts()` | Lists every overlapping pair of bindings. |
| `Keys.Conflict` | Raised with the newcomer and the incumbent when a registration overlaps. |
| `Keys.All` | Lists every binding. |
| `Keys.Unregister(modId)` | Removes all of a mod's bindings. Call it at shutdown. |
| `Keys.KeyName` | Converts a key code into a name for messages. |
| `Keys.Choose(slot, chord)` | Stores the player's choice; see [Let the Player Choose](#let-the-player-choose). |

## Prism Mod Shortcuts

The game's level editor uses the Ctrl chords (Ctrl+S saves a level), so the Prism mods use **Alt+key** until the
player chooses another shortcut:

| Chord | Window |
|---|---|
| Alt+D | The shared [debug window](diagnostics.md#debug-window) |
| Alt+P | Prism · Settings, the described settings of every mod |
| Alt+T | Topaz's menu |
| Alt+E | Sapphire's menu |
| Alt+C | CamDisplay's menu |
| Alt+S | Stats |

Register the letter of your own menu, so that a clash is reported: `me.BindKey("menu.open", (int)KeyCode.M, KeyMods.Alt, "Open the My Mod menu");`

## Read Alt Chords on a Mac

On macOS, Unity's `Input` drops some letters while Option is held, and which letters depend on the key. Read the letter
of an Alt chord through PrismLib.UI's `MacKeys`, which asks the window server for the key state on a Mac and falls back
to `Input` elsewhere:

```csharp
void Update()
{
    bool alt = MacKeys.Held(KeyCode.LeftAlt) || MacKeys.Held(KeyCode.RightAlt);
    bool d = MacKeys.Down(KeyCode.D);   // poll every frame, whether or not Alt is held
    if (alt && d) ToggleDebug();
}
```

`MacKeys.Down` reports the frame in which the key went down, so poll it **every frame**. `MacKeys` is missing from older
PrismLib.UI copies; call it through the fallback in [Rules for PrismLib.UI Types](bridge.md#rules-for-prismlibui-types).
