# Facet

Facet is a UI engine for Unity mods, built on runtime UI Toolkit: one shared kit of windows, controls,
theming, navigation and search, so that a mod's settings screens are a page of data and calls instead
of a framework of its own. It targets any Unity game on Mono, and later IL2CPP.

The Prism mods (Quartz, Topaz, Sapphire, CamDisplay) draw their menus with it, through
[PrismLib.UI](/docs/prismlib/ui/). Nothing in Facet names a game or a mod loader, so any Unity mod can
use it.

```csharp
var surface = new Surface(Host, "MyModWindow", Layer.Window);
var window = new Window(surface.Root, "main", "My Mod", new Rect(120, 80, 480, 320));
Controls.Toggle(window.Body, "Enabled", Bind.To(() => Cfg.Enabled, v => Cfg.Enabled = v));
```

## What it gives you

- **Windows** that drag, resize, scale and remember where they were, on layers, so a popup or a dialog
  always draws above the window that opened it.
- **Rows bound to your data**: toggle, slider, number, choice, dropdown, text, colour and key capture.
  Each reads your getter on every refresh and records its change for undo.
- **A settings window in one call**: a side rail of pages, tab rows, and search across every page.
- **Theming by role**: a colour per role, plus sizes and per-part looks that a skin can replace.
- **Editor parts**: a canvas with snapping, menus with shortcuts, an inspector over many selected
  items, reorderable lists, card grids and paged search lists.
- **One undo history** for the session, with the chord, the header arrows and per-document validity.
- **Languages**: Facet's own words in English and Korean, your words through your translator, and the
  OS's CJK fonts for Korean, Chinese and Japanese.
- **Coexistence**: several mods, and several Facet versions, in one game, sharing Escape, the mouse
  wheel and the animation speed.

## Where to start

1. [Install and reference](install.md): get `Facet.0.2.dll`, reference it, ship it.
2. [Use it from a mod](quickstart.md): a host, a window, a row, and the per-frame input calls.
3. [Hosts and languages](hosts.md) and [Theming](theming.md): make it yours.
4. The rest is reference: [Rows and regions](rows.md), [Settings window](settings-window.md),
   [Undo history](undo.md), the editor parts, and [the API in 0.2](api.md).

The standalone mod's Gallery shows one of every control and part, a page each, and its source is the
best set of examples:
[`Gallery.cs`](https://github.com/PrismMods/Facet/blob/main/Facet.Mod/Gallery.cs),
[`GalleryParts.cs`](https://github.com/PrismMods/Facet/blob/main/Facet.Mod/GalleryParts.cs) and
[`GalleryEditor.cs`](https://github.com/PrismMods/Facet/blob/main/Facet.Mod/GalleryEditor.cs).

## Version

This documents Facet **0.2** (`Facet.0.2.dll`). The minor version is part of the file name, so mods
built against different minors run side by side; see [Versions and coexistence](compatibility.md).

## Notes

- **License.** MIT. Source: [PrismMods/Facet](https://github.com/PrismMods/Facet).
- **Unofficial.** Facet isn't made by or affiliated with 7th Beat Games.
- **Major AI use.** AI tools wrote much of this project's code and documentation. People direct,
  review and test the work.
