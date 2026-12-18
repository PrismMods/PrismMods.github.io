# PrismLib

PrismLib is the shared library under the Prism mods for *A Dance of Fire and Ice*: Quartz, Topaz,
Sapphire and CamDisplay.

When several mods are installed together, they can write the same game state (`RDC.auto`, the editor
camera, HUD visibility) or bind the same keys. Mod loaders do not detect this kind of conflict: it shows
up as "autoplay is broken" with three suspects. PrismLib gives the mods a common place to coordinate:

- **[Claims](claims.md)** record which mod owns a piece of game state.
- **[The key registry](keys.md)** records which mods want a hotkey, so clashes can be reported.
- **[The settings schema](settings.md)** lets each mod describe its settings, so they can be shown and
  searched together.
- **[The debug window and the layout editor](diagnostics.md)** gather every mod's logs, fields and
  on-screen elements into one window each.

On top of that, **PrismLib.UI** is the interface the mods share: the [suite menu](suite-shell.md), the
shared panels, the input gate and the [update toast](toast.md), built on
[Facet](/docs/facet/).

PrismLib is optional for the mods that use it. If it cannot be loaded, or a claim is denied, a mod
keeps working on its own.

## Two assemblies

PrismLib is two DLLs, and one question decides which a piece of code belongs in: **does it need a
single shared instance across mods?**

| | `PrismLib.dll` | `PrismLib.UI.dll` |
|---|---|---|
| Holds | Claims, keys, the settings schema, debug sources, the layout registry, PrismLib's own settings | The suite menu, the debug and settings panels, the layout editor, the input gate, the update toast |
| Depends on | The .NET base library only, so it loads before anything and is testable outside the game | Unity, TextMesh Pro and `Facet.0.2.dll` |
| Copies | One, shared by every mod | One per mod folder; the newest loads |
| Installed by | The bootstrap, into a shared `PrismLib` folder | The mod's own zip |
| Call sites | Behind an `Available` check | Call it directly |

Two mods each drawing their own toast is correct, so the interface half is an ordinary dependency. A
claim is only worth anything if every mod asks the same registry, so the shared half is one instance.

## Where to start

1. [Install and reference](install.md): what a mod ships, and the bootstrap call.
2. [The bridge class](bridge.md): the two rules that keep a mod loading when PrismLib is missing.
3. Then the part you need: [claims](claims.md), [keys](keys.md), [settings](settings.md), the
   [debug window](diagnostics.md), or [PrismLib.UI](ui.md).

## Status

- Claims, the key registry and the settings schema are used by Topaz, Sapphire and CamDisplay. Quartz
  has not adopted them yet.
- PrismLib.UI is adopted screen by screen. Interface code moves into it when more than one mod would
  otherwise keep its own copy; code that depends on one mod's state stays in that mod.

## Notes

- **License.** MIT; the mods that use PrismLib are GPL-3.0, and a permissive library leaves that choice
  to each mod. Source: [PrismMods/PrismLib](https://github.com/PrismMods/PrismLib).
- **Unofficial.** PrismLib isn't made by or affiliated with 7th Beat Games.
- **Stability.** Mods and mod loaders can crash the game or make it unstable. After the game updates,
  uninstall your mod loader, then install it again once your mods support the new version.
- **Major AI use.** AI tools wrote much of this project's code and documentation. People direct,
  review and test the work.
