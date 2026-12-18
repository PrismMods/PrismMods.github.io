# Install and reference

This page explains how PrismLib reaches a player's game, which files your mod must ship, and how your mod
references and loads the library.

## Player installation

Players do not install PrismLib themselves. Each Prism mod compiles in
[`bootstrap/PrismBootstrap.cs`](https://github.com/PrismMods/PrismLib/blob/main/bootstrap/PrismBootstrap.cs),
a single source file that installs the library on the mod's first run:

1. It looks for `PrismLib.dll` in a shared `PrismLib` folder beside the mod folders.
2. If that copy is missing or older than the one the mod ships, it installs the mod's copy. If the mod
   ships none, it downloads the current release and checks its SHA-256 hash before loading it.
3. It checks the release feed in the background. A newer version is downloaded then and used from the next
   launch.

When several Prism mods are installed, the first one to load installs the library, and the others use the
copy that is already loaded.

## Files a mod ships

| File | Location | Purpose |
|---|---|---|
| `PrismBootstrap.cs` | Compiled into the mod | Finds, installs and updates PrismLib, and resolves both assemblies. It never throws. |
| `PrismGate.cs`, `PrismSettingRows.cs` | Compiled into the mod, if it uses them | Ready-made code for the [input gate](ui.md#input-gate) and the [settings rows](ui.md#settings-rows-and-key-capture). |
| `PrismLib.bundle` | Beside the mod (UnityModManager), or in the mod's `UserData` folder (MelonLoader) | A copy of `PrismLib.dll`, installed into the shared folder when it is newer, so that a first launch needs no network. |
| `PrismLib.UI.dll` | In the mod folder (UnityModManager), or in `UserLibs/` (MelonLoader) | The interface half, an ordinary dependency. |
| `Facet.0.2.dll` | Beside `PrismLib.UI.dll` | The UI engine that PrismLib.UI is built on. |

For a UnityModManager mod named `MyMod`, the installed folders therefore look like this:

```text
UMMMods/
├── MyMod/
│   ├── Info.json
│   ├── MyMod.dll            (PrismBootstrap.cs is compiled into it)
│   ├── PrismLib.bundle
│   ├── PrismLib.UI.dll
│   └── Facet.0.2.dll
└── PrismLib/                (created by the bootstrap)
    ├── PrismLib.dll
    └── settings.txt
```

Three rules apply to these files:

- **Ship `PrismLib.dll` as `PrismLib.bundle`, never as a `.dll`.** MelonLoader and UMMBridge load every DLL
  they find in a mod folder or in `UserLibs`. A file named `PrismLib.dll` there would be loaded as a second
  PrismLib beside the shared one, and the two would keep separate registries.
- **Under MelonLoader, place `PrismLib.UI.dll` in `UserLibs`, not in `Mods`.** MelonLoader scans
  `Mods/*.dll` for a `MelonMod` and warns about every file that contains none.
- **Include `PrismLib.UI.dll` and `Facet.0.2.dll` in your download.** If you leave them out, the mod still
  works on your own machine, where they are already installed, but fails on a player's machine.

## Get the DLLs

Every [PrismLib release](https://github.com/PrismMods/PrismLib/releases) carries `PrismLib.dll`,
`PrismLib.UI.dll` and `Facet.0.2.dll`. The release feed,
[`prismlib.json`](https://github.com/PrismMods/PrismLib/blob/main/prismlib.json), lists each file with its
URL and SHA-256 hash. The bootstrap reads this feed:

```json
{
    "version": "1.1.1.0",
    "url": ".../v1.1.1.0/PrismLib.dll", "sha256": "...",
    "ui": { "url": ".../v1.1.1.0/PrismLib.UI.dll", "sha256": "..." },
    "facet": { "name": "Facet.0.2.dll", "url": ".../v1.1.1.0/Facet.0.2.dll", "sha256": "..." }
}
```

The Prism mods fetch all three files into their `lib/` folder with a script that verifies every hash before
it replaces anything. [Topaz's `lib/update-prismlib.sh`](https://github.com/PrismMods/Topaz/blob/main/lib/update-prismlib.sh)
is a suitable starting point. GitHub caches the feed for a few minutes, so a release that was published
moments ago may not be visible yet.

## Reference the DLLs

Reference the three DLLs from your project file without copying them to the build output (`Private` is
`False`), and compile the bootstrap into the mod:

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

Your release script then copies `PrismLib.UI.dll` and `Facet.0.2.dll` into the download, and copies
`PrismLib.dll` into it under the name `PrismLib.bundle`. Build with the .NET Framework 4.8 tools that the
game's mods use; the Prism mods build with `xbuild`.

## Call the bootstrap

Two calls are needed when the mod loads:

1. **`PrismBootstrap.SyncUi()`** must run before any code that names a PrismLib.UI type. Only one copy of
   PrismLib.UI can load per session, so this call first brings every mod folder's copy, and the Facet copy
   beside it, up to the newest version present.
2. **`PrismBootstrap.Ensure(...)`** installs or updates `PrismLib.dll` and reports whether it can be used.
   Call it from your [bridge class](bridge.md), which is the only class allowed to name `PrismLib.dll`
   types.

### Bootstrap under UnityModManager

UnityModManager passes each mod a `ModEntry` whose `Path` is the mod's own folder. The folder above it is
the mods root, and the bundle sits inside the mod folder:

```csharp
public static bool Load(UnityModManager.ModEntry entry)
{
    PrismLib.Bootstrap.PrismBootstrap.SyncUi();

    string dir = entry.Path.TrimEnd('/', '\\');                    // .../UMMMods/MyMod
    PrismBridge.Init(modsRoot: Path.GetDirectoryName(dir),         // .../UMMMods
                     bundle: Path.Combine(dir, "PrismLib.bundle"));

    // The mod's own setup follows. It must work whether or not Init succeeded.
    return true;
}
```

### Bootstrap under MelonLoader

A MelonLoader mod is a single DLL in `Mods/`, and its data lives in `UserData/<Mod>/`. The mods root is
therefore `MelonEnvironment.ModsDirectory`, and the bundle sits in the mod's data folder:

```csharp
public override void OnInitializeMelon()
{
    PrismLib.Bootstrap.PrismBootstrap.SyncUi();

    string data = Path.Combine(MelonEnvironment.UserDataDirectory, "MyMod");
    PrismBridge.Init(modsRoot: MelonEnvironment.ModsDirectory,
                     bundle: Path.Combine(data, "PrismLib.bundle"));
}
```

### `Ensure` parameters

`PrismBootstrap.Ensure(log, minimum, modsRoot, bundle)` returns `true` when PrismLib is present and can be
loaded. Every parameter is optional:

- **`log`** receives the bootstrap's messages, for example `MyLog.Info`.
- **`minimum`** is the oldest PrismLib version the mod needs. An installed copy older than this is replaced
  from the feed.
- **`modsRoot`** is the folder that contains the mod folders (`UMMMods`, `Mods` or `Plugins`). Always pass
  it. Without it, the bootstrap guesses from the location of its own code, and that guess is wrong when a
  mod does not run from its own folder, for example under UMMBridge or from a versioned runtime folder.
- **`bundle`** is the path of your `PrismLib.bundle`. By default the bootstrap looks beside its own code.

`Ensure` never throws. Every failure returns `false`, and the mod then runs on its own. It waits for the
network only when no usable copy exists at all, and then only briefly. Only the paths given in the first
call of a session are used.

## File locations

- The shared folder is `<mods root>/PrismLib/`. It holds `PrismLib.dll` and PrismLib's own
  [`settings.txt`](settings.md#prismlibs-own-settings).
- `PrismLib.UI.dll` is resolved first beside the mod, then in the shared folder, then in `<game>/UserLibs`.
- Nothing in PrismLib names a mod loader. The same DLLs serve UnityModManager and MelonLoader.
