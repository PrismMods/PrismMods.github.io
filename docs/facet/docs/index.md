# Facet

Facet is a user-interface engine for Unity mods, built on Unity's runtime UI Toolkit. It provides windows, controls,
theming, navigation and search, so a mod's settings screen is a short list of calls bound to the mod's own data. Facet
targets any Unity game that runs on Mono; IL2CPP support is planned. Facet names no game and no mod loader.

The Prism mods (Quartz, Topaz, Sapphire and CamDisplay) draw their menus with Facet through
[PrismLib.UI](/docs/prismlib/ui/).

The following example opens a window with one switch bound to a field of the mod:

```csharp
var surface = new Surface(MyModUi.Host, "MyModWindow", Layer.Window);
var window = new Window(surface.Root, "main", "My Mod", new Rect(120, 80, 480, 320));
Controls.Toggle(window.Body, "Enabled", Bind.To(() => Cfg.Enabled, v => Cfg.Enabled = v));
```

`Cfg` is a field of the mod. [Use It from a Mod](quickstart.md) explains each line.

## Features

- **Windows** that the player can drag, resize and scale. Layers keep popups above the window that opened them.
- **Rows bound to your data:** switches, sliders, number fields, choices, dropdowns, text fields, color pickers and key
  capture. See [Rows](rows.md).
- **A settings window** in one call, with a side rail, tabs and search. See [Settings Window](settings-window.md).
- **Theming by role.** See [Theming](theming.md).
- **Editor parts:** a canvas, menus, an [inspector](inspector.md), lists and card grids. See the
  [API Reference](api.md#editor-apis).
- **Undo** for the session. See [Undo History](undo.md).
- **Languages** in English and Korean, with your own translator. See [Hosts and Languages](hosts.md).
- **Coexistence** of several mods and several Facet versions. See [Versions and Coexistence](compatibility.md).

## Getting Started

Install with [Install](install.md), then follow [Use It from a Mod](quickstart.md). The
[API Reference](api.md) indexes every public entry point. The standalone Facet mod's
[Gallery](https://github.com/PrismMods/Facet/blob/main/Facet.Mod/Gallery.cs) shows every control, with working code.

## Documented Version

This documentation covers Facet 0.2 (`Facet.0.2.dll`); see [Versions and Coexistence](compatibility.md).

## License and Disclaimers

- **License.** MIT. Source: [PrismMods/Facet](https://github.com/PrismMods/Facet).
- **Unofficial.** Facet is not made by, or affiliated with, 7th Beat Games.
- **AI use.** AI tools wrote much of this project's code and documentation. People direct, review and test the work.
