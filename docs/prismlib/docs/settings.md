# Settings

The settings schema describes each setting of a mod: its type, label, location, and how to read and write its value.
The mod keeps its own storage; PrismLib stores only the description. Prism · Settings, opened with Alt+P by default,
shows the described settings of every loaded mod in one window, and searches them together.

![The Prism · Settings window on its General page, with five numbered parts](assets/settings-window.webp)

1. The pages. A page that a mod names in `SettingEntry.Page` is added here.
2. The search box, which searches the settings of every mod.
3. A setting without a group.
4. A group, from `SettingEntry.Group`.
5. The installed PrismLib version.

## Describe Settings

A mod passes its whole list of settings to `ModHandle.DescribeSettings` once it has registered. `Get` returns the
current value, and `Set` receives the new value, writes it and saves it. The example describes one setting of each
common kind:

```csharp
var s = Settings.Instance;   // the mod's own settings object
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
        Page = "Overlay", Group = "Position",
        Options = new[] { "Top left", "Top right", "Bottom left", "Bottom right" },
        Get = () => s.corner, Set = v => { s.corner = (int)v; s.Save(); },   // the index into Options
    },
    new SettingEntry {
        Id = "overlay.toggleKey", Kind = SettingKind.Shortcut, Label = "Show or hide the overlay",
        Page = "Shortcuts", Group = "Overlay",
        Get = () => s.toggleKey, Set = v => { s.toggleKey = (string)v; s.Save(); },   // text such as "Alt+O"
    },
    new SettingEntry {
        Id = "overlay.reset", Kind = SettingKind.Action, Label = "Reset the overlay position",
        Page = "Overlay", Group = "Position", ActionLabel = "Reset",
        Get = () => null,                               // required even for an action, or the entry is skipped
        Set = _ => { s.ResetPosition(); s.Save(); },    // called when the button is pressed
    },
});
```

- **`DescribeSettings` replaces the mod's previous description.** Pass the complete list in one call. Call it again when
  the list changes, for example when a setting appears only after another one is enabled.
- An entry without an `Id` or a `Get` is skipped.
- **`Page`** and **`Group`** place the setting. Settings that name the same page share it, whichever mod they come from.

| `Kind` | `Get` returns | `Set` receives |
|---|---|---|
| `Bool` | A `bool` | A `bool` |
| `Int` | A number | An `int` |
| `Float` | A number | A `float` |
| `Enum` | The index of the selected option | An `int`, the index into `Options` |
| `Text` | A `string` | A `string` |
| `Colour` | A Unity `Color`, or a string such as `"#ff8800"` | A Unity `Color` |
| `Key` | The key's name, such as `"F5"` | The name of the key the player pressed, such as `"F6"` |
| `Shortcut` | The shortcut as text, such as `"Alt+T"` | The shortcut the player pressed, with its modifiers, such as `"Ctrl+Shift+F6"` |
| `Action` | Any value; the value is not shown | `null`, when the button is pressed |

`Shortcut` is the kind to use for a hotkey the player may change. See [Customizable Shortcuts](keys.md#customizable-shortcuts).

## Setting Fields

| Field | Meaning |
|---|---|
| `Id` | Stable within the mod across versions, for example `editor.effectiveBpm`. |
| `Kind` | One of the kinds in the table above. |
| `Label`, `Tooltip` | The text shown, already in the player's language. The mod translates its own text. |
| `Page`, `Group` | The page of the sidebar and the section within it. |
| `Keywords` | Additional search terms, such as synonyms or former names. |
| `Order` | The sort position; lower values come first. |
| `Get`, `Set` | Read the current value; write a new value and save it. |
| `Min`, `Max`, `Step` | The range of an `Int` or `Float` setting. |
| `Options` | For `Enum`: the names shown, in order. |
| `ActionLabel` | For `Action`: the text of the button. |
| `Visible`, `Enabled` | Optional conditions that hide a row or show it dimmed. Prism · Settings does not read them yet. |

## Read the Schema

Any mod can search the schema, for example to offer its own search box:

```csharp
foreach (var hit in PrismLib.Settings.Search("bpm"))
    MyLog.Info($"{hit.Key}: {hit.Value.Page} > {hit.Value.Group} > {hit.Value.Label}");
```

| Member | Description |
|---|---|
| `Settings.Search(query)` | Ranks the label, id, group, page and keywords of every mod's settings. Returns `(owner, entry)` pairs. An empty query returns all settings. |
| `Settings.Of(modId)` | Lists the settings of one mod. |
| `Settings.Changed` | Raised whenever a mod describes its settings again. |
| `Settings.Unregister(modId)` | Removes a mod's settings. Call it at shutdown. |

`SettingsPanel` draws the schema through its own row type, `SettingRow`, so PrismLib.UI does not reference `PrismLib.dll`.
The [settings rows](ui.md#settings-rows-and-key-capture) convert between the two.

## PrismLib Settings

PrismLib has settings of its own. They are stored as `key=value` lines in `settings.txt` in the shared PrismLib folder, and
they appear first in Prism · Settings, on the pages **General**, **Screen** and **Shortcuts**. Read them through `PrismLib.Config`.

| Key (constant) | Setting | Values and default |
|---|---|---|
| `fps.show` (`Prism.FpsKey`) | **Show FPS**: one frame-rate readout for every Prism mod | `1` or `0`; `0` |
| `anim.duration` (`Prism.AnimKey`) | **Animation duration (ms)**: the length of a standard transition in every Facet-built Prism window | 0 to 400; `120`. `0` turns animation off. |
| `scroll.smooth` (`Prism.SmoothKey`) | **Smooth scrolling**: windows glide to the position the mouse wheel sends them to | On by default |
| `update.restart` (`Prism.RestartKey`) | **After a mod update**: ask, restart now or restart later | `0` ask, `1` restart, `2` later |
| `window.sizes` (`Prism.WindowSizesKey`) | **Extra window sizes**: sizes added to the game's Resolution setting when they fit the screen | Text such as `1920x1080, 2560x1440`; the common 16:9 sizes by default; empty adds none |
| `window.ratio` (`Prism.WindowRatioKey`) | **Aspect ratio**: the one shape the Resolution setting lists | Text such as `16:9`; `All` by default |
| `keys.SettingsPanelPrism` (`Keys.SettingsWindow`) | **Prism settings**: the shortcut of Prism · Settings | Text; `Alt+P` by default |
| `keys.DebugPanel` (`Keys.DebugWindow`) | **Prism debug window**: the shortcut of the debug window | Text; `Alt+D` by default |
| `load.logo` (`Prism.LoadingLogoKey`) | **Prism logo**: the logo shown while the game loads a level (macOS) | `1` or `0`; on when Sapphire is installed |
| `load.bar` (`Prism.LoadingBarKey`) | **Loading bar**: the progress bar during the same loads (macOS) | `1` or `0`; on when Sapphire is installed |

`PrismLib.Config` offers `Get(key, fallback)`, `GetBool(key, fallback)`, `Set(key, value)`, `SetBool(key, value)` and `Has(key)`:

```csharp
bool showFps = PrismLib.Config.GetBool(PrismLib.Prism.FpsKey);
```

### Apply Settings Every Frame

PrismLib.dll cannot reach Unity or Facet, so each mod copies these values into PrismLib.UI every frame. Put each copy in
its own `NoInlining` method, and wrap each call in `try`/`catch`: an older installed PrismLib that lacks a member then
affects only that copy.

```csharp
[MethodImpl(MethodImplOptions.NoInlining)]
internal static void TickShared()
{
    // PrismLib.UI.Toolkit's FpsCounter and Anim, not Facet's Anim.
    FpsCounter.Tick(PrismLib.Config.GetBool(PrismLib.Prism.FpsKey));   // counts a frame once, however many mods call it
    PrismLib.UI.Toolkit.Anim.Duration = PrismLib.Prism.AnimDuration;
    PrismLib.UI.Toolkit.Anim.SmoothScroll = SmoothScroll(PrismLib.Config.Get(PrismLib.Prism.SmoothKey));
}

// Off only for "0" or "false"; a missing, empty or other value reads as on.
// Config.GetBool is not used: it reads an unrecognised value as off.
static bool SmoothScroll(string v) =>
    v == null || (v.Trim() != "0" && !v.Trim().Equals("false", StringComparison.OrdinalIgnoreCase));

[MethodImpl(MethodImplOptions.NoInlining)]
internal static void CopySizes()
{
    // null means that the player never set the value; WindowSizes then uses its default.
    PrismLib.UI.Toolkit.WindowSizes.List = PrismLib.Config.Get(PrismLib.Prism.WindowSizesKey);
    PrismLib.UI.Toolkit.WindowSizes.Ratio = PrismLib.Config.Get(PrismLib.Prism.WindowRatioKey);
}

[MethodImpl(MethodImplOptions.NoInlining)]
internal static void CopyLoading()
{
    PrismLib.UI.Toolkit.LoadBar.Logo = PrismLib.Prism.LoadingLogo;
    PrismLib.UI.Toolkit.LoadBar.Bar = PrismLib.Prism.LoadingBar;
}
```

Older installed copies of PrismLib lack some of these members, which is why each copy has its own method. The window sizes and the
loading screen affect the game only when the mod installs the patches described under [PrismLib.UI](ui.md#extra-window-sizes).
