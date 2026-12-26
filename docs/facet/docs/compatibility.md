# Versions and Coexistence

Several mods can load different copies of Facet in one game. This page describes how versions are named, which copy
a mod receives, and the state that the loaded copies share.

## Versions and File Names

A version has three parts, *major.minor.patch*. The DLL name carries the major and minor numbers:
`Facet.<major>.<minor>.dll`. Every 0.2.x release is `Facet.0.2.dll`.

| Case | Result |
|---|---|
| Different minor versions, for example `Facet.0.1.dll` and `Facet.0.2.dll` | Separate assemblies. Each mod that references one receives its own copy. |
| The same minor version | The first copy the game loads serves every mod that references that file name. |

The following game folder holds three mods under UnityModManager:

```text
Mods/
  ModA/   ModA.dll   Facet.0.2.dll   (a 0.2.1 copy)
  ModB/   ModB.dll   Facet.0.2.dll   (a 0.2.0 copy)
  ModC/   ModC.dll   Facet.0.1.dll
```

ModA and ModB share one 0.2 copy, whichever loads first. ModC uses its own 0.1 copy. All three cooperate on Escape,
the mouse wheel and the undo chord.

## Compatibility Rules

- **A patch release removes and changes no public API.** Enum members are only appended (for example `Cursors.Kind`
  and `Role`), so code that handles an enum must accept an unknown value.
- **Shared values keep their type.** A copy that finds a stored value of an unexpected type uses a private value and
  logs the problem once.

A mod built against 0.2.0 therefore runs on any 0.2.x copy.

A patch release can add a public member; 0.2.2 added `Nav.Back()` and `HostOptions.SearchAlias`. The copy that the game
loads may be older than the one you ship and lack the member. Call such a member from a method of its own, marked
`NoInlining`, and catch the exception that a missing member throws.

## State Shared by Loaded Copies

| State | Behavior |
|---|---|
| Window stack | Escape closes the topmost window of any loaded version. Blocking game input considers the windows of every version. |
| Mouse wheel | `Input.TickWheel` takes effect once per frame. The first call with a non-zero delta scrolls the topmost open window of any version by one notch. |
| Undo chord | `Input.HandleUndo` is answered once per frame. A later call in that frame receives the first call's answer. If the topmost window belongs to an older copy, that copy's host handles the chord. |
| `Anim.Speed` | Shared from 0.2; 0.1 keeps its own value. Scales the motion of every window. 0 makes every transition instant. |
| `Anim.SmoothScroll` | Shared from 0.2; off when unset. Makes every window glide to its wheel target, or jump there. |

Writing `Anim.Speed` or `Anim.SmoothScroll` changes every Facet window in the game, including other mods' windows.
Write them only from a setting that the player chooses:

```csharp
// After the settings load, and whenever the player changes these settings.
Anim.Speed = Cfg.AnimationSpeed;      // 1 is normal speed; 0 turns motion off
Anim.SmoothScroll = Cfg.SmoothScroll;
```

`Cfg` is your mod's settings object.

## Requirements for Your Mod

- **Ship the DLL under its own name.** Place `Facet.0.2.dll` beside your mod, or depend on the standalone Facet mod.
  Never rename the file or merge it into your assembly.
- **Use a minor version's file for its API.** A mod that uses a member added in 0.3 references and ships
  `Facet.0.3.dll`. A 0.2 mod is unaffected.
- **Call the per-frame input hooks from every mod.** Each hook is answered once per frame across all mods, so the
  extra calls are not duplicated work. See [Use It from a Mod](quickstart.md#4-call-facet-every-frame).
