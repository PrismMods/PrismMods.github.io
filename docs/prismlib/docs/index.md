# PrismLib

PrismLib is the shared library of the Prism mods for *A Dance of Fire and Ice* (ADOFAI): Quartz, Topaz, Sapphire
and CamDisplay. It provides a common registry for game state, hotkeys, settings and logs, and a common interface.

When two mods write the same game state (for example `RDC.auto`) or respond to the same key, the player sees a
malfunction, and the mod loader logs nothing that names the cause. PrismLib records what each mod uses:

| Part | Page | Recorded information |
|---|---|---|
| Claims | [Claims](claims.md) | The mod that owns each piece of game state |
| Key registry | [Keys](keys.md) | The mods that bind each hotkey; an overlap is reported |
| Settings schema | [Settings](settings.md) | Each mod's settings, shown together in Prism · Settings |
| Debug window and layout editor | [Debug Window and Layout Editor](diagnostics.md) | The logs, values and movable elements of every mod |

The log then names the owner. For example:

```text
PrismLib: Sapphire was denied Autoplay (held by Topaz for editor autoplay toggle)
```

PrismLib.UI adds the interface the mods share: the [suite menu](suite-shell.md), the shared panels, the
[input gate](ui.md#input-gate) and the [update toast](toast.md). It is built on [Facet](/docs/facet/).

PrismLib is optional. A mod runs on its own when PrismLib cannot be loaded or a claim is refused.

## Two Assemblies

One question decides where code belongs: does it need a single instance shared by all mods?

| | `PrismLib.dll` | `PrismLib.UI.dll` |
|---|---|---|
| Contains | Claims, keys, the settings schema, debug sources, the layout registry and PrismLib's own settings | The suite menu, the shared panels, the layout editor, the input gate and the update toast |
| Depends on | The .NET base library only | Unity, TextMesh Pro and `Facet.0.2.dll` |
| Loaded | One copy, shared by every mod | One copy per mod folder; the newest is loaded |
| Installed by | The bootstrap, into a shared `PrismLib` folder | The mod's own download |
| Called | Through a bridge that checks `Available` | Directly |

Interface code does not need one instance: when two mods each draw an update notice, both notices are correct.
Read [Install and Reference](install.md) and [The bridge class](bridge.md) before you write code that uses PrismLib.

## Status

- Topaz, Sapphire and CamDisplay use claims, the key registry and the settings schema. Quartz does not use them yet.
- PrismLib.UI is adopted one screen at a time. Code moves into it when more than one mod would otherwise keep a copy;
  code that depends on the state of one mod stays in that mod.

## License and Disclaimers

- PrismLib is released under the MIT license. The mods that use it are GPL-3.0. The source is at
  [PrismMods/PrismLib](https://github.com/PrismMods/PrismLib).
- PrismLib is not made by, or affiliated with, 7th Beat Games.
- AI tools wrote much of the code and documentation. People directed, reviewed and tested the work.
