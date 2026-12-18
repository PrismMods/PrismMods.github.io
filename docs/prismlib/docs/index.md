# PrismLib

PrismLib is the shared library used by the Prism mods for *A Dance of Fire and Ice*: Quartz, Topaz,
Sapphire and CamDisplay. It lets several mods run in the same game without interfering with one another,
and it gives them a common interface.

## Conflicts between mods

When several mods are installed together, two of them can write the same piece of game state, such as the
autoplay flag (`RDC.auto`), the editor camera or the visibility of the HUD, or they can respond to the same
key. Mod loaders do not detect this kind of conflict. To the player it appears as a plain malfunction
("autoplay is broken"), and nothing in the logs indicates which of the installed mods caused it.

PrismLib gives the mods a common registry in which they declare what they use:

- **[Claims](claims.md)** record which mod currently owns a piece of game state.
- **[The key registry](keys.md)** records which mods want each hotkey, so that an overlap is reported.
- **[The settings schema](settings.md)** lets each mod describe its settings, so that the settings of every
  mod can be shown and searched in one window.
- **[The debug window and the layout editor](diagnostics.md)** collect the logs, live values and movable
  on-screen elements of every mod into one window each.

For example, when Topaz and Sapphire are both installed and the player reports that autoplay no longer
works, the log contains a line such as the following, which names the mod that holds the autoplay state and
the reason it gave:

```text
PrismLib: Sapphire was denied Autoplay (held by Topaz for editor autoplay toggle)
```

On top of the registry, **PrismLib.UI** provides the interface the mods share: the
[suite menu](suite-shell.md), the shared panels, the input gate and the [update toast](toast.md). It is
built on [Facet](/docs/facet/), a UI engine for Unity mods.

PrismLib is optional for the mods that use it. If it cannot be loaded, or if a claim is refused, a mod
continues to work on its own.

## Two assemblies

PrismLib consists of two DLLs. One question decides which of them a piece of code belongs in: **does it
need a single shared instance across all mods?**

| | `PrismLib.dll` | `PrismLib.UI.dll` |
|---|---|---|
| Contains | Claims, keys, the settings schema, debug sources, the layout registry and PrismLib's own settings | The suite menu, the debug and settings panels, the layout editor, the input gate and the update toast |
| Depends on | The .NET base library only, so it loads before anything else and can be tested outside the game | Unity, TextMesh Pro and `Facet.0.2.dll` |
| Copies at run time | One, shared by every mod | One per mod folder; the newest copy is loaded |
| Installed by | The bootstrap, into a shared `PrismLib` folder | The mod's own download |
| Call sites | Guarded by an `Available` check | Called directly |

A claim is meaningful only if every mod asks the same registry, so the registry half must exist exactly
once. Interface code has no such requirement: when two mods each draw their own update notice, both notices
are correct. The interface half is therefore an ordinary dependency that each mod ships.

## Where to start

1. [Install and reference](install.md) explains what a mod ships and how it calls the bootstrap.
2. [The bridge class](bridge.md) describes the two rules that keep a mod loading when PrismLib is missing.
   Read it before you write any code that uses PrismLib.
3. Continue with the part you need: [claims](claims.md), [keys](keys.md), [settings](settings.md), the
   [debug window](diagnostics.md), [PrismLib.UI](ui.md) or the [suite menu](suite-shell.md).
4. [Common pitfalls](gotchas.md) lists the mistakes that have broken real Prism mods.

## Adoption status

- Topaz, Sapphire and CamDisplay use claims, the key registry and the settings schema. Quartz has not
  adopted them yet.
- PrismLib.UI is adopted one screen at a time. Interface code moves into it when more than one mod would
  otherwise keep its own copy; code that depends on the state of one mod stays in that mod.

## License and disclaimers

- **License.** PrismLib is released under the MIT license. The mods that use it are GPL-3.0; a permissive
  library leaves that choice to each mod. The source is at
  [PrismMods/PrismLib](https://github.com/PrismMods/PrismLib).
- **Unofficial.** PrismLib is not made by, or affiliated with, 7th Beat Games.
- **Stability.** Mods and mod loaders can crash the game or make it unstable. After the game updates,
  uninstall your mod loader, and install it again once your mods support the new version.
- **Major AI use.** AI tools wrote much of this project's code and documentation. People direct, review
  and test the work.
