# Settings

A mod describes each of its settings and how to read and write it; storage stays with the mod. Every
loaded mod's settings can then be shown in one window (Prism · Settings, Alt+P) and searched together.

```csharp
me.DescribeSettings(new[] {
    new SettingEntry {
        Id = "editor.effectiveBpm", Kind = SettingKind.Bool,
        Label = "Effective BPM on the angle readout", Page = "Features", Group = "Editor",
        Keywords = new[] { "bpm", "tempo" },
        Get = () => Settings.Instance.effectiveBpm,
        Set = v => Settings.Instance.effectiveBpm = (bool)v,
    },
});
```

**`DescribeSettings` replaces the mod's previous description**; it does not add to it. Build the whole
list and hand it over once, and again whenever it changes.

## A setting

| Field | What it is |
|---|---|
| `Id` | Stable within the mod: `editor.effectiveBpm`. |
| `Kind` | `Bool`, `Int`, `Float`, `Enum`, `Key`, `Colour`, `Text` or `Action`. |
| `Label`, `Tooltip` | Already in the player's language: the owning mod translates. |
| `Page`, `Group` | The top-level page ("Features", "Keybinds") and the section within it. |
| `Keywords` | Extra search terms: synonyms, old names. |
| `Order` | Sort order within the group. |
| `Get`, `Set` | Read the current value, boxed for its kind; write it and persist it. |
| `Visible`, `Enabled` | Optional: hide the row, or grey it out, when another setting is off. |
| `Min`, `Max`, `Step` | For `Int` and `Float`. |
| `Options` | For `Enum`: the names shown, the index being the value. |
| `ActionLabel` | For `Action`: the button's text. |

## Reading the schema

- **`Settings.Search(query)`** is a ranked search over every loaded mod's settings (label, id, group, page
  and keywords) and returns `(owner, entry)` pairs. Ties keep declaration order.
- **`Settings.Of(modId)`** lists one mod's settings; **`Settings.Changed`** is raised when any mod
  describes again.
- **`Settings.Unregister(modId)`** drops a mod's settings when it shuts down.

PrismLib.UI's `SettingsPanel` renders the schema. It takes its own `SettingRow`, not `SettingEntry`, so
that PrismLib.UI never references `PrismLib.dll`: your bridge converts one into the other.

## PrismLib's own settings

PrismLib has a few settings of its own, stored in `settings.txt` in the shared PrismLib folder and listed
first in Prism · Settings. Read them through `PrismLib.Config`:

| Key | Setting | Value |
|---|---|---|
| `fps.show` (`Prism.FpsKey`) | **Show FPS**, one frame-rate readout shared by every Prism mod | `1` or `0`, default off |
| `anim.duration` (`Prism.AnimKey`) | **Animation duration (ms)**: a standard transition in every Facet-built Prism window | 0-400, default 120; 0 turns animation off |
| `scroll.smooth` (`Prism.SmoothKey`) | **Smooth scrolling**: windows glide to where the wheel sends them | Default on |
| `update.restart` (`Prism.RestartKey`) | **After a mod update**: ask, restart now, or restart later | `0`, `1`, `2` |

`PrismLib.dll` cannot reference Unity or Facet, so each mod's bridge copies these into PrismLib.UI every
frame, behind a NoInlining method and a `catch`:

```csharp
[MethodImpl(MethodImplOptions.NoInlining)]
internal static void TickShared()
{
    // PrismLib.UI.Toolkit's FpsCounter and Anim, not Facet's Anim.
    FpsCounter.Tick(PrismLib.Config.GetBool(PrismLib.Prism.FpsKey));   // counts a frame once, however many mods tick
    PrismLib.UI.Toolkit.Anim.Duration = PrismLib.Prism.AnimDuration;
    PrismLib.UI.Toolkit.Anim.SmoothScroll = SmoothScroll(PrismLib.Config.Get(PrismLib.Prism.SmoothKey));
}

// Off only for "0" or "false": missing, empty or anything else reads on.
static bool SmoothScroll(string v) =>
    v == null || (v.Trim() != "0" && !v.Trim().Equals("false", StringComparison.OrdinalIgnoreCase));
```

Parse `scroll.smooth` by that rule yourself rather than with `Config.GetBool`, which reads anything
unrecognised as off, or `Prism.SmoothScroll`, which older installed copies lack.
