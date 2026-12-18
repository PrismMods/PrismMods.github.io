# Bridge class

`PrismLib.dll` is not guaranteed to be present. The first launch may have had no network and no bundle, a
download may have failed, or the player may have deleted the file. If your mod names a PrismLib type in the
wrong place, the .NET runtime fails to load the mod's class with a `TypeLoadException`, before
`PrismBootstrap.Ensure` has a chance to run, and the mod loader disables the mod.

The solution is to keep every reference to `PrismLib.dll` in one class, conventionally named
`PrismBridge`, and to follow two rules in it. The rest of the mod calls the bridge and never names a
PrismLib type.

## Rules for referencing PrismLib types

1. **No PrismLib type in a field.** The runtime resolves the types of a class's fields when it loads the
   class, before any of its methods run. If `PrismLib.dll` is missing at that moment, the class cannot load
   at all, so `Ensure` never runs. Store PrismLib handles in fields of type `object`, and cast them where
   you use them.
2. **No PrismLib type outside the bridge, and every bridge method that names one runs only when
   `PrismBridge.Available` is true.** The runtime resolves the types a method uses when it compiles that
   method, whether or not the lines that use them ever run. Mark each such method
   `[MethodImpl(MethodImplOptions.NoInlining)]`: if the compiler inlined it into a caller, its types would be
   resolved together with the caller's.

## Example: Write a complete bridge class

The following bridge registers the mod, claims the autoplay state, and releases everything when the mod
shuts down:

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

`Init` may name `PrismBootstrap` directly, because the bootstrap is compiled into your own mod. Only the
types that live in `PrismLib.dll` cause the problem.

`Prism.Register` returns a `ModHandle`, the object through which the mod claims state, binds keys and
describes its settings. Calling `Register` again with the same id returns the same handle.

## Call the bridge from the mod

Code outside the bridge asks the bridge a question and works the same way when PrismLib is absent. For
example, the mod's autoplay feature checks the claim before it writes the game's state:

```csharp
internal static class AutoplayToggle
{
    internal static void Set(bool on)
    {
        // Without PrismLib the mod behaves as it always did. With it, the mod writes only while it holds the claim.
        if (PrismBridge.Available && !PrismBridge.MayWriteAutoplay()) return;
        RDC.auto = on;
    }
}
```

`AutoplayToggle` names no PrismLib type, so it compiles and runs whether or not `PrismLib.dll` was
installed. The check of `Available` comes first, so `MayWriteAutoplay`, which is compiled only when it is
called, is never reached when the library is missing.

Call `Shutdown` in the same way, when the mod unloads or its master switch turns off:

```csharp
if (PrismBridge.Available) PrismBridge.Shutdown();
```

## Check the bridge before release

These failures never appear on a machine where PrismLib is installed. The script `tools/check-bridge.sh` in
the [PrismLib repository](https://github.com/PrismMods/PrismLib/tree/main/tools) reproduces a failed
install: it loads a built mod with `PrismLib.dll` absent and `PrismLib.UI.dll` present, checks both rules,
and compiles each method you name that the mod calls without checking `Available`:

```sh
./tools/check-bridge.sh path/to/MyMod.dll MyMod.PrismBridge Init Shutdown Tick
```

The script also reads the IL of each named method and resolves every type it touches with `PrismLib.dll`
absent, following the lambdas and helper classes the method uses. This matters because on Mono a method
that names a missing type can compile without error and fail only when it runs. A failure prints the method
and the PrismLib member it reached. Run the script before every release.

## Rules for PrismLib.UI types

`PrismLib.UI.dll` ships beside the mod, so a mod that requires it may hold its types in fields and call it
without a guard. Two cases still need care:

- **An older copy may be the one that is loaded.** Only one copy of PrismLib.UI loads per session, and
  another mod's older copy can be loaded first, before the bootstrap's sync has updated it. Reach any
  feature newer than the oldest copy you support (the suite menu, `MacKeys`, the suite theme and `Words`)
  through a `NoInlining` method inside a `try`/`catch`, or through a one-time probe of the type, and hold
  what it returns as `object`. For example:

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

- **A mod that must start without PrismLib.UI** follows rule 1 for PrismLib.UI's types as well. Mono lays
  out every field of a class when it compiles a call into that class, so a class with a PrismLib.UI field
  fails before your own availability check can run. `NO_UI=1 ./tools/check-bridge.sh …` checks a mod in
  that situation.
