# Common pitfalls

This page lists the mistakes that have broken real Prism mods, and the practices that prevent them. Most of
these problems appear only on a player's machine and never on the developer's, where every file is already
installed.

## Loading pitfalls

- **A PrismLib type in a field of the bridge class** prevents the class from loading before `Ensure` can
  install the library, and the loader disables the mod with a `TypeLoadException`. Hold handles as `object`.

    ```csharp
    private static PrismLib.ModHandle _me;   // wrong: the class cannot load without PrismLib.dll
    private static object _me;               // right: cast to ModHandle inside a NoInlining method
    ```

    See [The bridge class](bridge.md).

- **A PrismLib type in a method outside the bridge** is resolved when that method is compiled, whether or
  not the line that uses it ever runs. Keep every such method in the bridge, mark it `NoInlining`, and call
  it only when `Available` is true.
- **Run `tools/check-bridge.sh` before every release.** On Mono, compiling a method that names a missing type
  can succeed and fail only later, when the method runs, so the check also reads each method's IL.
- **An older PrismLib.UI may be the copy that is loaded.** Only one copy loads per session. Reach any feature
  newer than the oldest copy you support through a `NoInlining` method inside a `try`/`catch`, and call
  `PrismBootstrap.SyncUi()` before any code that names a PrismLib.UI type.

## Shipping pitfalls

- **Ship `PrismLib.dll` as `PrismLib.bundle`.** As a `.dll` in the mod folder or in `UserLibs`, it would be
  loaded by the mod loader as a second PrismLib beside the shared one.
- **Include `PrismLib.UI.dll` and `Facet.0.2.dll` in the download.** If they are missing, only players are
  affected, because your own game already has them.
- **Release PrismLib before the mod that needs it.** Your mod's minimum version and its bundle come from the
  published feed, and GitHub caches the feed for a few minutes after a release.
- **Under MelonLoader, place `PrismLib.UI.dll` in `UserLibs`**, not in `Mods`.

## Runtime pitfalls

- **`DescribeSettings` and `DescribeLayout` replace** everything the mod described before. Build the
  complete list each time.

    ```csharp
    me.DescribeSettings(featureSettings);
    me.DescribeSettings(keySettings);                            // wrong: the feature settings are gone
    me.DescribeSettings(featureSettings.Concat(keySettings));    // right: one complete list
    ```

- **An action setting still needs a `Get`.** The registry skips any entry without one, so give an `Action`
  entry `Get = () => null`. See [Settings](settings.md#example-describe-common-setting-kinds).
- **Claims are advisory.** A refused claim returns `null`, and nothing prevents a mod from writing the state
  anyway. Check for `null` before every write.
- **Shut down cleanly.** When the mod unloads or its master switch turns off, release its claims and remove
  its keys, settings, log sources and layout targets (`Claims.ReleaseAll`, `Keys.Unregister`,
  `Settings.Unregister`, `Diagnostics.Unregister`, `Layout.Unregister`), call `PrismGate.Shutdown`, and
  `Dispose` the suite menu.
- **Wrap your own input polls in `InputGate.Exempt`**, or the gate hides your keys from your own mod while a
  Prism window is open.
- **Read Alt chords through `MacKeys`, every frame.** On a Mac, Unity's `Input` drops some letters while
  Option is held.
- **Prism chords use Alt.** The level editor uses the Ctrl chords.
- **Copy PrismLib's own settings into PrismLib.UI every frame** (animation duration, smooth scrolling and
  the FPS readout), because `PrismLib.dll` cannot reach Unity. See
  [Settings](settings.md#prismlibs-own-settings).

## Window pitfalls

PrismLib.UI's windows are Facet windows, so [Facet's common pitfalls](/docs/facet/gotchas/) apply as well: there are
no style sheets at run time, scroll containers must be allowed to shrink, a literal colour needs
`Paint.Forget`, and the first window of a session takes about 85 ms longer to open than the windows after
it.
