# Settings

The settings schema lets a mod describe each of its settings: its type, its label, where it belongs and how
to read and write its value. The mod keeps storing its settings in its own way; PrismLib stores only the
description. Because every loaded mod describes its settings in the same form, they can be shown together in
one window (Prism · Settings, opened with Alt+P) and searched together.

## Describe settings

A mod hands its whole list of settings to `ModHandle.DescribeSettings` once, after it has registered:

```csharp
me.DescribeSettings(new[] {
    new SettingEntry {
        Id = "editor.effectiveBpm", Kind = SettingKind.Bool,
        Label = "Effective BPM on the angle readout", Page = "Features", Group = "Editor",
        Keywords = new[] { "bpm", "tempo" },
        Get = () => Settings.Instance.effectiveBpm,
        Set = v => { Settings.Instance.effectiveBpm = (bool)v; Settings.Instance.Save(); },
    },
});
```

**`DescribeSettings` replaces the mod's previous description; it does not add to it.** Build the complete
list and hand it over in one call. If you call it twice, for example once for features and once for key
bindings, only the second list remains. Call it again whenever the list itself changes, such as when a
setting appears only after another feature is enabled.

An entry with no `Id` or no `Get` is skipped.

## Example: Describe common setting kinds

The following description covers each common kind of setting. `Get` returns the current value, and `Set`
receives the new value, writes it, and saves it:

```csharp
var s = Settings.Instance;
me.DescribeSettings(new[] {
    new SettingEntry {
        Id = "overlay.show", Kind = SettingKind.Bool, Label = "Show the overlay",
        Page = "Overlay", Group = "General", Order = 0,
        Get = () => s.showOverlay, Set = v => { s.showOverlay = (bool)v; s.Save(); },
    },
    new SettingEntry {
        Id = "overlay.opacity", Kind = SettingKind.Float, Label = "Opacity",
        Page = "Overlay", Group = "General", Order = 1, Min = 0, Max = 1, Step = 0.05,
        Get = () => s.opacity, Set = v => { s.opacity = (float)v; s.Save(); },
    },
    new SettingEntry {
        Id = "overlay.corner", Kind = SettingKind.Enum, Label = "Corner",
        Page = "Overlay", Group = "Position", Order = 0,
        Options = new[] { "Top left", "Top right", "Bottom left", "Bottom right" },
        Get = () => s.corner, Set = v => { s.corner = (int)v; s.Save(); },   // the index into Options
    },
    new SettingEntry {
        Id = "overlay.colour", Kind = SettingKind.Colour, Label = "Text colour",
        Page = "Overlay", Group = "Appearance",
        Get = () => s.textColour, Set = v => { s.textColour = (Color)v; s.Save(); },
    },
    new SettingEntry {
        Id = "overlay.toggleKey", Kind = SettingKind.Key, Label = "Show or hide the overlay",
        Page = "Keybinds", Group = "Overlay",
        Get = () => s.toggleKey.ToString(),
        Set = v => { s.toggleKey = (KeyCode)Enum.Parse(typeof(KeyCode), (string)v); s.Save(); },
    },
    new SettingEntry {
        Id = "overlay.reset", Kind = SettingKind.Action, Label = "Reset the overlay position",
        Page = "Overlay", Group = "Position", Order = 1, ActionLabel = "Reset",
        Get = () => null,                       // required even for an action, or the entry is skipped
        Set = _ => { s.ResetPosition(); s.Save(); },   // called when the button is pressed
    },
});
```

When Prism · Settings draws these entries, `Set` receives the following types:

| `Kind` | `Get` returns | `Set` receives |
|---|---|---|
| `Bool` | A `bool` | A `bool` |
| `Int` | A number | An `int` |
| `Float` | A number | A `float` |
| `Enum` | The index of the selected option | An `int`, the index into `Options` |
| `Text` | A `string` | A `string` |
| `Colour` | A Unity `Color`, or a string such as `"#ff8800"` | A Unity `Color` |
| `Key` | The key's name, such as `"F5"` | The name of the key the player pressed, such as `"F6"` |
| `Action` | Anything (the value is not shown) | `null`, when the button is pressed |

## Setting fields

| Field | Meaning |
|---|---|
| `Id` | An identifier that stays the same across versions within the mod, for example `editor.effectiveBpm`. |
| `Kind` | `Bool`, `Int`, `Float`, `Enum`, `Key`, `Colour`, `Text` or `Action`. |
| `Label`, `Tooltip` | The text shown to the player, already in the player's language: the mod translates its own text. |
| `Page`, `Group` | The page the setting appears on ("Features", "Keybinds") and the section within that page. |
| `Keywords` | Additional search terms, such as synonyms or former names. |
| `Order` | The sort position; lower values come first. |
| `Get`, `Set` | Read the current value; write a new value and save it. |
| `Min`, `Max`, `Step` | The range of an `Int` or `Float` setting. |
| `Options` | For `Enum`: the names shown, in order. The value is the index of the selected name. |
| `ActionLabel` | For `Action`: the text of the button. |
| `Visible`, `Enabled` | Optional conditions for hiding a row or showing it disabled. They are stored in the schema, but Prism · Settings does not read them at present. |

## Read the schema

The registry can be read by any mod, for example to offer a search box of its own:

```csharp
foreach (var hit in PrismLib.Settings.Search("bpm"))
    MyLog.Info($"{hit.Key}: {hit.Value.Page} > {hit.Value.Group} > {hit.Value.Label}");
```

- **`Settings.Search(query)`** searches the label, id, group, page and keywords of every loaded mod's
  settings, and returns ranked `(owner, entry)` pairs. An empty query returns every setting.
- **`Settings.Of(modId)`** lists the settings of one mod.
- **`Settings.Changed`** is raised whenever a mod describes its settings again.
- **`Settings.Unregister(modId)`** removes a mod's settings. Call it when the mod shuts down.

PrismLib.UI's `SettingsPanel` draws the schema. It takes its own row type, `SettingRow`, rather than
`SettingEntry`, so that PrismLib.UI never depends on `PrismLib.dll`. The ready-made
[`PrismSettingRows.cs`](ui.md#settings-rows-and-key-capture) performs that conversion.

## PrismLib's own settings

PrismLib has a few settings of its own. They are stored in `settings.txt` in the shared PrismLib folder, as
lines of the form `key=value`, and appear first in Prism · Settings. Read them through `PrismLib.Config`:

| Key | Setting | Values |
|---|---|---|
| `fps.show` (`Prism.FpsKey`) | **Show FPS**: one frame-rate readout shared by every Prism mod | `1` or `0`; off by default |
| `anim.duration` (`Prism.AnimKey`) | **Animation duration (ms)**: the length of a standard transition in every Facet-built Prism window | 0 to 400; 120 by default; 0 turns animation off |
| `scroll.smooth` (`Prism.SmoothKey`) | **Smooth scrolling**: windows glide to the position the mouse wheel sends them to | On by default |
| `update.restart` (`Prism.RestartKey`) | **After a mod update**: ask, restart now, or restart later | `0`, `1` or `2` |
| `window.sizes` (`Prism.WindowSizesKey`) | **Extra window sizes**: sizes added to the game's Resolution setting when they fit the screen | Text such as `1920x1080, 2560x1440`; the common 16:9 sizes by default; empty adds none |
| `window.ratio` (`Prism.WindowRatioKey`) | **Aspect ratio**: the one shape that the game's Resolution setting lists | Text such as `16:9`; every shape by default |

`PrismLib.Config` offers `Get(key, fallback)`, `GetBool(key, fallback)`, `Set(key, value)`,
`SetBool(key, value)` and `Has(key)`. For example, a mod can read whether the FPS readout is on:

```csharp
bool showFps = PrismLib.Config.GetBool(PrismLib.Prism.FpsKey);
```

### Apply settings every frame

`PrismLib.dll` cannot reference Unity or Facet, so it cannot apply these settings itself. Each mod's bridge
copies them into PrismLib.UI every frame, inside a `NoInlining` method that its caller wraps in a
`try`/`catch`:

```csharp
[MethodImpl(MethodImplOptions.NoInlining)]
internal static void TickShared()
{
    // PrismLib.UI.Toolkit's FpsCounter and Anim, not Facet's Anim.
    FpsCounter.Tick(PrismLib.Config.GetBool(PrismLib.Prism.FpsKey));   // counts a frame once, however many mods call it
    PrismLib.UI.Toolkit.Anim.Duration = PrismLib.Prism.AnimDuration;
    PrismLib.UI.Toolkit.Anim.SmoothScroll = SmoothScroll(PrismLib.Config.Get(PrismLib.Prism.SmoothKey));
}

// Off only for "0" or "false"; a missing, empty or unrecognised value reads as on.
static bool SmoothScroll(string v) =>
    v == null || (v.Trim() != "0" && !v.Trim().Equals("false", StringComparison.OrdinalIgnoreCase));
```

Parse `scroll.smooth` by this rule yourself. `Config.GetBool` reads an unrecognised value as off, which is
the opposite of the intended default, and `Prism.SmoothScroll` is missing from older installed copies of
PrismLib.

Copy the two window settings in the same way, in a method of its own that the caller wraps in `try` and
`catch`, so that an older installed copy of PrismLib without them affects nothing else:

```csharp
[MethodImpl(MethodImplOptions.NoInlining)]
internal static void CopySizes()
{
    // No fallback: null means that the player never set the value, and WindowSizes then uses its default.
    PrismLib.UI.Toolkit.WindowSizes.List = PrismLib.Config.Get(PrismLib.Prism.WindowSizesKey);
    PrismLib.UI.Toolkit.WindowSizes.Ratio = PrismLib.Config.Get(PrismLib.Prism.WindowRatioKey);
}
```

These settings affect the game only when a mod also installs the patches that
[Extra window sizes](ui.md#extra-window-sizes) describes.
