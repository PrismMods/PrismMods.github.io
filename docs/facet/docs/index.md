# Facet

Facet is a user-interface engine for Unity mods, built on Unity's runtime UI Toolkit. It provides one
shared kit of windows, controls, theming, navigation and search. With Facet, a mod's settings screen is a
short list of calls bound to the mod's own data, rather than a framework that the mod must write and
maintain itself. Facet targets any Unity game that runs on Mono; support for IL2CPP is planned.

The Prism mods (Quartz, Topaz, Sapphire and CamDisplay) draw their menus with Facet, through
[PrismLib.UI](/docs/prismlib/ui/). Facet itself names no game and no mod loader, so any Unity mod can use
it.

The following example opens a window that contains one switch. The switch reads and writes
`Cfg.Enabled`, a field that belongs to the mod:

```csharp
var surface = new Surface(Host, "MyModWindow", Layer.Window);
var window = new Window(surface.Root, "main", "My Mod", new Rect(120, 80, 480, 320));
Controls.Toggle(window.Body, "Enabled", Bind.To(() => Cfg.Enabled, v => Cfg.Enabled = v));
```

A `Surface` is a panel on the screen, drawn on a layer. A `Window` is the draggable frame inside that
panel. `Controls.Toggle` adds a labelled switch to the window's body and connects it to the mod's field
through a `Bind`, a getter and a setter. [Use it from a mod](quickstart.md) explains each line, together
with the calls that a mod adds to its per-frame update.

## What Facet provides

- **Windows** that the player can drag, resize and scale, and that reopen where they were left. Windows
  sit on layers, so a popup or a dialog always draws above the window that opened it.
- **Rows bound to your data.** Facet provides switches, sliders, number fields, segmented choices,
  dropdowns, text fields, colour pickers and key-capture fields. Each row reads your getter on every
  refresh and records each change for undo.
- **A complete settings window in one call**, with a side rail of pages, tab rows and search across every
  page.
- **Theming by role.** A theme assigns a colour to each role (panel, text, accent and so on). It also holds
  the sizes and the per-part looks, which a skin can replace.
- **Editor parts:** a canvas with snapping, menus with keyboard shortcuts, an inspector that edits many
  selected items at once, reorderable lists, card grids and paged search lists.
- **One undo history** for the whole session. The undo chord and the arrows in each window's header drive
  it, and a step can be bound to the document on which it was made.
- **Languages.** Facet's own words are available in English and Korean, your words pass through your own
  translator, and Korean, Chinese and Japanese text draws with the operating system's CJK fonts.
- **Coexistence.** Several mods, and several versions of Facet, can run in one game. They share Escape,
  the mouse wheel and the animation speed.

## Where to start

1. [Install and reference](install.md): obtain `Facet.0.2.dll`, reference it from your project and ship
   it with your mod.
2. [Use it from a mod](quickstart.md): create a host, a window and a row, and add the per-frame input
   calls.
3. [Hosts and languages](hosts.md) and [Theming](theming.md): connect Facet to your mod's log,
   translations, storage and colours.
4. The remaining pages are reference material: [Rows and regions](rows.md),
   [Settings window](settings-window.md), [Undo history](undo.md), the editor parts, and
   [the API in 0.2](api.md).

The standalone mod's Gallery shows one of every control and part, one page each. Its source is the most
complete set of working examples:
[`Gallery.cs`](https://github.com/PrismMods/Facet/blob/main/Facet.Mod/Gallery.cs),
[`GalleryParts.cs`](https://github.com/PrismMods/Facet/blob/main/Facet.Mod/GalleryParts.cs) and
[`GalleryEditor.cs`](https://github.com/PrismMods/Facet/blob/main/Facet.Mod/GalleryEditor.cs).

## Documented version

This documentation covers Facet **0.2** (`Facet.0.2.dll`). The minor version is part of the file name, so
mods built against different minor versions run side by side; see
[Versions and coexistence](compatibility.md).

## License and disclaimers

- **License.** Facet is released under the MIT license. The source is at
  [PrismMods/Facet](https://github.com/PrismMods/Facet).
- **Unofficial.** Facet is not made by, or affiliated with, 7th Beat Games.
- **Major AI use.** AI tools wrote much of this project's code and documentation. People direct, review
  and test the work.
