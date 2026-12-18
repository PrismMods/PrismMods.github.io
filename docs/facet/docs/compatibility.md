# Versions and coexistence

Facet is designed to be loaded by several mods at once, each of which may have been built against a
different version of it. This page explains how versions are numbered, which copy of Facet a mod
receives, what the loaded copies share, and what that means for your mod.

## Versions and file names

A Facet version has three parts, *major.minor.patch* (for example 0.2.1). The DLL's file name carries the
first two: `Facet.<major>.<minor>.dll`, so every 0.2.x release is `Facet.0.2.dll`.

- **Different minor versions load side by side.** `Facet.0.1.dll` and `Facet.0.2.dll` are different
  assemblies, so a mod built against 0.1 and a mod built against 0.2 each receive their own.
- **Within one minor version, the first copy loaded is used by every mod.** Two mods that ship
  `Facet.0.2.dll` share whichever copy the game loads first.

The following game folder holds three mods under UnityModManager:

```text
Mods/
  ModA/   ModA.dll   Facet.0.2.dll   (a 0.2.1 copy)
  ModB/   ModB.dll   Facet.0.2.dll   (a 0.2.0 copy)
  ModC/   ModC.dll   Facet.0.1.dll
```

ModA and ModB share one 0.2 copy, whichever of the two loads first. ModC uses its own 0.1 copy. All
three mods' windows still cooperate on Escape, the mouse wheel and the undo chord, as described below.

## Rules Facet follows

These rules make the sharing safe:

- **A patch release adds no public API.** Any new public member raises the minor version, and with it
  the file name. Adding members within a minor would be unsafe: a mod built against a later 0.2.x could
  receive an earlier copy that lacks the member.
- **Signatures never change** within a minor version, and enum members are only appended (for example
  `Cursors.Kind` and `Role`). Code that handles an enum should therefore treat an unknown value
  gracefully.
- **Shared values keep their type.** The values that loaded copies share are stored under keys whose
  types never change, and a copy that finds a bad value falls back to a private one and logs the problem
  once.

As a result, a mod built against 0.2.0 runs on any 0.2.x copy.

## What the loaded copies share

Some things must be one per game, whichever version drew the window:

- **The window stack.** Escape closes the topmost window of any loaded version, and blocking the game's
  input considers every version's windows.
- **The mouse wheel.** `Input.TickWheel` is counted once per frame: the first call with a non-zero delta
  takes the frame, and the topmost open window of any version scrolls by one notch.
- **The undo chord.** `Input.HandleUndo` is counted the same way, and a second mod's call in the same
  frame receives the first call's answer. When the topmost window belongs to a Facet copy older than the
  undo chord, that copy's own host handles the chord.
- **`Anim.Speed`**, from 0.2 on (0.1 keeps its own). One value slows, speeds up or stops the motion of
  every window; 0 makes every transition instant.
- **`Anim.SmoothScroll`**, from 0.2 on (off when unset). One value makes every window either glide to
  where the mouse wheel sends it, or step there at once.

Because the animation values are shared, writing them changes every Facet window in the game, including
other mods' windows. Write them only from a setting that the player chose:

```csharp
// After your settings load, and whenever the player changes these settings.
Anim.Speed = Cfg.AnimationSpeed;      // 1 is normal speed; 0 turns motion off
Anim.SmoothScroll = Cfg.SmoothScroll;
```

Here `Cfg` stands for your mod's settings object.

## What this means for your mod

- **Ship the DLL under its own name.** Place `Facet.0.2.dll` beside your mod, or depend on the standalone
  Facet mod. Never rename it, and never merge it into your own assembly; either would break the sharing
  described above.
- **Any 0.2.x runs your mod.** Whichever 0.2 copy loads first has every member that a 0.2 mod uses. New
  API arrives in a new minor version, with a file of its own.
- **To use a newer minor version, reference and ship its file.** A mod that needs a member added in, for
  example, 0.3 references `Facet.0.3.dll` and ships that file; it does not affect mods that use 0.2.
- **Every mod calls the per-frame input hooks.** Each hook is answered once per frame across all mods and
  versions, so calling them from every mod is correct, not duplicated work. See
  [Use it from a mod](quickstart.md#4-call-facet-every-frame).
