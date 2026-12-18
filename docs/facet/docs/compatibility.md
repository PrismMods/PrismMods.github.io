# Versions and coexistence

Facet is meant to be loaded by several mods at once, built against different versions of it. A few
fixed rules make that safe.

## Coexistence

Several mods can load Facet at once, so the rules are fixed:

- The DLL name carries the version: `Facet.<major>.<minor>.dll`. Different minors load side by side. They share only what must be one per game (the window stack behind Escape and input, the wheel, `Anim.Speed`, `Anim.SmoothScroll`), through keys whose types never change.
- A patch release adds no public API; any new public member bumps the minor. Append-only within a minor is not safe: the first-loaded copy of a minor wins, so a mod built against a later 0.2.x could be handed an earlier one without the member. Signatures never change and enum members go last. A mod built against 0.2.0 runs on any 0.2.x.
- Ship `Facet.<major>.<minor>.dll` beside your mod, or depend on the standalone Facet mod. Never rename or merge it.

## Shared across versions

`Anim.Speed` is one value for every loaded Facet from 0.2 on (0.1 keeps its own), so one setting slows or
stops every window's motion; 0 is instant. So is `Anim.SmoothScroll` (0.2 on; unset is off), so one
setting makes every window glide to where the mouse wheel sends it or step at once. `Input.TickWheel` is
counted once per frame: the first call with a delta takes the frame, and the topmost open window of any
version scrolls one notch. `Input.HandleUndo` is counted the same way, with the frame's answer kept for a second
mod's call; a topmost window of a Facet copy older than the undo chord leaves the chord to that copy's own host.


## What this means for your mod

- **Any 0.2.x runs your mod.** A patch never adds or changes public API, so whichever 0.2 copy loads
  first has every member a 0.2 mod uses. New API arrives in a new minor, with a file of its own.
- **Every mod calls the per-frame input hooks.** Each is answered once per frame across mods and
  versions, so calling them from every mod is correct, not duplicate work. See
  [Use it from a mod](quickstart.md).
