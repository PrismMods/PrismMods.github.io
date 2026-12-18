# Install and reference

## Players

Players do not install PrismLib directly. Each Prism mod includes
[`bootstrap/PrismBootstrap.cs`](https://github.com/PrismMods/PrismLib/blob/main/bootstrap/PrismBootstrap.cs),
which on first run installs `PrismLib.dll` into a shared folder beside the mod folders, from the copy the
mod ships or else from the release feed, checking its SHA-256 before loading it. Newer versions are
downloaded in the background and used from the next launch. If several Prism mods are installed, the
first one to load installs the library and the others use the copy already in memory.

## What a mod ships

| File | Where | Why |
|---|---|---|
| `PrismBootstrap.cs` | Compiled into the mod | Finds, installs and updates PrismLib, and resolves both assemblies. It never throws. |
| `PrismGate.cs`, `PrismSettingRows.cs` | Compiled into the mod, if it uses them | Drop-ins for the [input gate](ui.md#the-input-gate) and the [settings rows](ui.md#settings-rows-and-key-capture). |
| `PrismLib.bundle` | Beside the mod (UMM), or in the mod's `UserData` folder (MelonLoader) | A copy of `PrismLib.dll`, installed into the shared folder when it is newer, so a first launch needs no network. |
| `PrismLib.UI.dll` | In the mod folder (UMM), or `UserLibs/` (MelonLoader) | The interface half, an ordinary dependency. |
| `Facet.0.2.dll` | Beside `PrismLib.UI.dll` | The UI engine PrismLib.UI stands on. |

- **Ship `PrismLib.dll` as `PrismLib.bundle`, never as a `.dll`.** A loader that loads DLLs from the mod
  folder or `UserLibs` (MelonLoader, UMMBridge) would load it straight from there: a second PrismLib
  beside the shared one.
- **Under MelonLoader, put `PrismLib.UI.dll` in `UserLibs`, not `Mods`.** MelonLoader scans `Mods/*.dll`
  for a `MelonMod` and warns about anything that has none.
- **Leaving `PrismLib.UI.dll` or `Facet.0.2.dll` out of the zip** works on your machine, where they are
  already installed, and breaks on a player's.

## Get the DLLs

Every [release](https://github.com/PrismMods/PrismLib/releases) carries `PrismLib.dll`,
`PrismLib.UI.dll` and `Facet.0.2.dll`. Its feed,
[`prismlib.json`](https://github.com/PrismMods/PrismLib/blob/main/prismlib.json), lists each with its
URL and SHA-256, and is what the bootstrap reads:

```json
{
    "version": "1.1.1.0",
    "url": ".../v1.1.1.0/PrismLib.dll", "sha256": "...",
    "ui": { "url": ".../v1.1.1.0/PrismLib.UI.dll", "sha256": "..." },
    "facet": { "name": "Facet.0.2.dll", "url": ".../v1.1.1.0/Facet.0.2.dll", "sha256": "..." }
}
```

The Prism mods fetch all three into their `lib/` with a script that checks every hash before it replaces
anything; [Topaz's `lib/update-prismlib.sh`](https://github.com/PrismMods/Topaz/blob/main/lib/update-prismlib.sh)
is a copy to start from. GitHub caches the feed for a few minutes, so a release published just now may
not show yet.

## Reference them

```xml
<ItemGroup>
  <Reference Include="PrismLib"><HintPath>../lib/PrismLib.dll</HintPath><Private>False</Private></Reference>
  <Reference Include="PrismLib.UI"><HintPath>../lib/PrismLib.UI.dll</HintPath><Private>False</Private></Reference>
  <Reference Include="Facet.0.2"><HintPath>../lib/Facet.0.2.dll</HintPath><Private>False</Private></Reference>
</ItemGroup>
<ItemGroup>
  <Compile Include="Util/PrismBootstrap.cs" />
</ItemGroup>
```

Your release script then copies `PrismLib.UI.dll` and `Facet.0.2.dll` into the zip, and `PrismLib.dll`
in as `PrismLib.bundle`. Build with the .NET Framework 4.8 tools the game's mods use (the Prism mods
build with `xbuild`).

## Call the bootstrap

Call `SyncUi` before any code that names a PrismLib.UI type, then `Ensure` from your
[bridge class](bridge.md):

```csharp
public static bool Load(UnityModManager.ModEntry entry)
{
    // Only one copy of PrismLib.UI loads per session, so bring every mod folder's copy
    // (and the Facet beside it) up to the newest first.
    PrismLib.Bootstrap.PrismBootstrap.SyncUi();

    string dir = entry.Path.TrimEnd('/', '\\');
    PrismBridge.Init(modsRoot: Path.GetDirectoryName(dir), bundle: Path.Combine(dir, "PrismLib.bundle"));

    // ...the mod's own setup, which must not depend on the line above
    return true;
}
```

Under MelonLoader the mods root is `MelonEnvironment.ModsDirectory`, and the bundle sits in the mod's
`UserData` folder.

`PrismBootstrap.Ensure(log, minimum, modsRoot, bundle)` returns true when PrismLib is present and
loadable:

- **`log`** receives the bootstrap's lines.
- **`minimum`** is the oldest PrismLib version the mod needs. An older installed copy is replaced from the
  feed.
- **`modsRoot`** is the folder that holds the mod folders (`UMMMods`, `Mods` or `Plugins`). Pass it: the
  bootstrap can guess it from where its code was loaded, and the guess is wrong when a mod does not run
  from its own folder (under UMMBridge, or from a versioned runtime store).
- **`bundle`** is the path of your `PrismLib.bundle` (default: beside the bootstrap's code).

It never throws: every failure returns false, and the mod runs standalone. It waits on the network only
when there is no usable copy at all, and then briefly. Only the first call's paths count.

## Where things go

- The shared folder is `<mods root>/PrismLib/`: `PrismLib.dll` and PrismLib's own
  [`settings.txt`](settings.md#prismlibs-own-settings).
- `PrismLib.UI.dll` is resolved beside the mod first, then in the shared folder, then in
  `<game>/UserLibs`.
- Nothing in PrismLib names a mod loader: the same DLLs serve UnityModManager and MelonLoader.
