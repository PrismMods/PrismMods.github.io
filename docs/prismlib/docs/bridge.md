# The bridge class

`PrismLib.dll` may be missing: the first launch had no network and no bundle, a download failed, or the
player deleted it. A mod that names a PrismLib type in the wrong place then fails to load at all, with a
`TypeLoadException`, before `Ensure` ever runs. Keep every reference to `PrismLib.dll` in one class,
conventionally `PrismBridge`, and follow two rules.

## The two rules

1. **No PrismLib type in a field.** Field types are resolved when the class loads, before any of its
   methods run. If `PrismLib.dll` is missing, the class fails to load, `Ensure()` never runs, and the
   loader disables the mod. Store handles as `object` and cast where you use them.
2. **No PrismLib type outside the bridge**, and every bridge method that uses one runs only when
   `PrismBridge.Available` is true. The runtime resolves a method's types when it compiles the method,
   so keep each such method `[MethodImpl(MethodImplOptions.NoInlining)]`: inlined into a caller, its
   types would be resolved with the caller's.

```csharp
internal static class PrismBridge
{
    internal static bool Available { get; private set; }

    // PrismLib types held as object: a field typed ModHandle would stop this class loading.
    private static object _me, _autoplay;

    internal static void Init(string modsRoot, string bundle)
    {
        try
        {
            if (!PrismLib.Bootstrap.PrismBootstrap.Ensure(MyLog.Info, new Version(1, 1, 0), modsRoot, bundle)) return;
            Wire();
            Available = true;
        }
        catch (Exception e) { MyLog.Info("PrismLib unavailable, running alone: " + e.Message); }
    }

    // Kept out of Init: its PrismLib types resolve when it is compiled, which is only after Ensure.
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

`PrismBootstrap` is compiled into your own mod, so `Init` may name it: only `PrismLib.dll`'s own types
are the problem.

## Check it before a release

These failures never show on a machine where PrismLib is installed. `tools/check-bridge.sh` in the
[PrismLib repository](https://github.com/PrismMods/PrismLib/tree/main/tools) loads a built mod with
`PrismLib.dll` absent (and `PrismLib.UI.dll` present, the real shape of a failed install), checks both
rules, and compiles each method you name that the mod calls without checking `Available`:

```sh
./tools/check-bridge.sh path/to/MyMod.dll MyMod.PrismBridge Init Shutdown Tick
```

It also reads each named method's IL, resolving every type it touches with `PrismLib.dll` absent, and
follows the lambdas and helper classes it uses. A failure prints the method and the PrismLib member.
Run it before every release.

## PrismLib.UI is different, mostly

`PrismLib.UI.dll` ships beside the mod, so a mod that requires it may hold its types in fields and call
it without a guard. Two cases still need care:

- **An older copy may be the one loaded.** Only one PrismLib.UI loads per session, and another mod's
  older copy can win until the bootstrap's sync has run. Reach anything newer than the oldest copy you
  support (the suite menu, `MacKeys`, the suite theme and `Words`) through a NoInlining method behind a
  `try`/`catch`, or a one-time probe of the type, and hold what it returns as `object`.
- **A mod that must start without PrismLib.UI** follows rule 1 for PrismLib.UI's types too. Mono lays out
  every field of a class when it compiles a call into it, so a class with a PrismLib.UI field fails before
  your own availability check runs. `NO_UI=1 ./tools/check-bridge.sh …` checks that shape.
