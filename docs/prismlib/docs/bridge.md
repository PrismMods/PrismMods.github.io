# Bridge Class

`PrismLib.dll` may be absent: the first launch may have had no network, a download may have failed, or the player
may have deleted the file. If a class names a PrismLib type in the wrong place, the .NET runtime fails to load that
class with a `TypeLoadException` before `PrismBootstrap.Ensure` runs, and the mod loader disables the mod.

Keep every reference to `PrismLib.dll` in one class, conventionally `PrismBridge`. The rest of the mod calls the
bridge and names no PrismLib type.

## Rules for Referencing PrismLib Types

1. **No PrismLib type in a field.** The runtime resolves a class's field types when it loads the class. Store PrismLib
   handles in fields of type `object`, and cast them inside methods.
2. **No PrismLib type outside the bridge.** Each bridge method that names one carries
   `[MethodImpl(MethodImplOptions.NoInlining)]`, so that its types resolve only when it is compiled, and callers run it
   only when `PrismBridge.Available` is `true`. The runtime resolves a method's types when it compiles the method, even
   if those lines never run. Inlining would move them into the caller.

[`PrismBootstrap`](install.md#call-the-bootstrap) may be named directly, because it is compiled into your mod.

## Example: Write a Complete Bridge Class

The following bridge registers the mod, claims the autoplay state and releases everything at shutdown:

```csharp
using System;
using System.Runtime.CompilerServices;

internal static class PrismBridge
{
    internal static bool Available { get; private set; }

    // PrismLib types are held as object. A field of type ModHandle would stop this class from loading.
    private static object _me, _autoplay;

    internal static void Init(string modsRoot, string bundle)
    {
        try
        {
            if (!PrismLib.Bootstrap.PrismBootstrap.Ensure(MyLog.Info, new Version(1, 1, 0), modsRoot, bundle))
                return;
            Wire();
            Available = true;
        }
        catch (Exception e) { MyLog.Info("PrismLib unavailable, running alone: " + e.Message); }
    }

    // Kept out of Init: its PrismLib types are resolved when it is compiled, which happens only after Ensure.
    [MethodImpl(MethodImplOptions.NoInlining)]
    private static void Wire()
    {
        var me = PrismLib.Prism.Register("MyMod", typeof(PrismBridge).Assembly.GetName().Version);
        PrismLib.Prism.Log = MyLog.Info;
        _me = me;
        _autoplay = me.ClaimState(PrismLib.StateKey.Autoplay, "editor autoplay toggle");
    }

    // Callers check Available first.
    [MethodImpl(MethodImplOptions.NoInlining)]
    internal static bool MayWriteAutoplay() => _autoplay != null;

    [MethodImpl(MethodImplOptions.NoInlining)]
    internal static void Shutdown()
    {
        PrismLib.Claims.ReleaseAll("MyMod");
        PrismLib.Keys.Unregister("MyMod");
        PrismLib.Settings.Unregister("MyMod");
        PrismLib.Diagnostics.Unregister("MyMod");
        PrismLib.Layout.Unregister("MyMod");
    }
}
```

`Prism.Register` returns a `ModHandle`, through which the mod claims state, binds keys, describes settings and
offers logs. A second call with the same id returns the same handle. The [claims](claims.md), [keys](keys.md),
[settings](settings.md) and [debug window](diagnostics.md) pages describe the rest of the API.

## Call the Bridge from the Mod

Code outside the bridge checks `Available` first, so that it behaves as before without PrismLib:

```csharp
internal static class AutoplayToggle
{
    internal static void Set(bool on)
    {
        // Without PrismLib the mod writes as it always did. With it, the mod writes only while it holds the claim.
        if (PrismBridge.Available && !PrismBridge.MayWriteAutoplay()) return;
        RDC.auto = on;
    }
}
```

`AutoplayToggle` names no PrismLib type, so it compiles and runs whether or not `PrismLib.dll` is installed. When
the mod unloads, call `Shutdown` once: `if (PrismBridge.Available) PrismBridge.Shutdown();`.

## Check the Bridge Before Release

These failures appear only on a machine without PrismLib. `tools/check-bridge.sh` in the
[PrismLib repository](https://github.com/PrismMods/PrismLib/tree/main/tools) reproduces a failed install. It loads a
built mod with `PrismLib.dll` absent, checks both rules, and compiles each named method that the mod calls without a
check of `Available`. It also reads the IL of each named method, because on Mono a method that names a missing type can
compile and fail only when it runs. A failure prints the method and the PrismLib member it reached:

```sh
./tools/check-bridge.sh path/to/MyMod.dll MyMod.PrismBridge Init Shutdown Tick
```

Run the script before every release. `NO_UI=1` also leaves `PrismLib.UI.dll` out, for a mod that must start without it.

## Rules for PrismLib.UI Types

`PrismLib.UI.dll` ships beside the mod, so its types may appear in fields of a mod that ships it. Two cases still need
care:

- **An older copy may be the one loaded.** Only one copy loads per session, and another mod's older copy can load first.
  Reach any feature newer than the oldest copy you support, such as the [suite menu](suite-shell.md), `MacKeys`, the
  suite theme or `Words`, through a `NoInlining` method inside a `try`/`catch`, and hold its results as `object`:

    ```csharp
    // True when the loaded PrismLib.UI has MacKeys; checked once.
    private static bool? _hasMacKeys;

    internal static bool AltDown(KeyCode letter)
    {
        if (_hasMacKeys != false)
        {
            try { return MacAltDown(letter); }
            catch (Exception) { _hasMacKeys = false; }   // an older copy without MacKeys was loaded
        }
        return (Input.GetKey(KeyCode.LeftAlt) || Input.GetKey(KeyCode.RightAlt)) && Input.GetKeyDown(letter);
    }

    [MethodImpl(MethodImplOptions.NoInlining)]
    private static bool MacAltDown(KeyCode letter)
    {
        bool alt = MacKeys.Held(KeyCode.LeftAlt) || MacKeys.Held(KeyCode.RightAlt);
        bool down = MacKeys.Down(letter);   // a rising edge: call this every frame
        return alt && down;
    }
    ```

- **A mod that must start without PrismLib.UI** follows rule 1 for those types too. Mono lays out a class's fields when
  it compiles a call into that class, so a PrismLib.UI field fails before your own availability check runs.
