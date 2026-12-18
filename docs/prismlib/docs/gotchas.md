# Gotchas

The mistakes that took real Prism mods down, and the habits that avoid them. Most of them only show on a
player's machine, never on yours, where everything is installed.

## Loading

- **A PrismLib type in a bridge field** stops the class loading before `Ensure` can install the library,
  and the loader disables the mod with a `TypeLoadException`. Hold handles as `object`. See
  [The bridge class](bridge.md).
- **A PrismLib type outside the bridge** is resolved when that method is compiled, whether or not the
  line runs. Keep every such method in the bridge, NoInlining, and behind `Available`.
- **Run `tools/check-bridge.sh` before every release.** On Mono, compiling a method that names a missing
  type can still succeed and fail only when it runs, so the check also reads each method's IL.
- **An older PrismLib.UI may be the one loaded.** Only one copy loads per session. Reach anything newer
  than the oldest copy you support behind a NoInlining method and a `catch`, and call
  `PrismBootstrap.SyncUi()` before any code that names a PrismLib.UI type.

## Shipping

- **Ship `PrismLib.dll` as `PrismLib.bundle`.** As a `.dll` in the mod folder or `UserLibs`, a loader would
  load a second PrismLib beside the shared one.
- **Ship `PrismLib.UI.dll` and `Facet.0.2.dll` in the zip.** Leaving them out breaks only players.
- **Release PrismLib before the mod that needs it.** Your mod's minimum version and its bundle come from
  the published feed; GitHub caches the feed for a few minutes after a release.
- **Under MelonLoader, `PrismLib.UI.dll` goes in `UserLibs`**, not `Mods`.

## Behaviour

- **`DescribeSettings` and `DescribeLayout` replace** everything the mod described before: build the whole
  list each time.
- **Claims are advice.** A denied claim returns `null`, and nothing stops a mod writing the state anyway.
  Check for `null`.
- **Shut down cleanly.** On unload or master-off, release claims and unregister keys, settings, log
  sources and layout targets (`Claims.ReleaseAll`, `Keys.Unregister`, `Settings.Unregister`,
  `Diagnostics.Unregister`, `Layout.Unregister`), call `PrismGate.Shutdown`, and `Dispose` the suite
  menu.
- **Wrap your own polls in `InputGate.Exempt`**, or the gate hides your keys from you while a Prism
  window is open.
- **Read Alt chords through `MacKeys`**, every frame. On a Mac, Unity's `Input` drops some letters while
  Option is held.
- **Prism chords are Alt+key.** The level editor owns the Ctrl chords.
- **Copy PrismLib's settings into PrismLib.UI every frame** (animation duration, smooth scrolling, FPS):
  `PrismLib.dll` cannot reach Unity. See [Settings](settings.md#prismlibs-own-settings).

## Windows

PrismLib.UI's windows are Facet windows, so [Facet's gotchas](/docs/facet/gotchas/) apply too: no style
sheets at run time, scroll containers that must be allowed to shrink, literal colours that need
`Paint.Forget`, and the first window of a session costing about 85 ms more than the rest.
