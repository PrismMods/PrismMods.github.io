# Install and Reference

Each Prism mod compiles a bootstrap that installs PrismLib on the player's machine. This page lists the files a mod
ships, and describes how the mod references and loads the library.

## Player Installation

Players install nothing themselves. [`bootstrap/PrismBootstrap.cs`](https://github.com/PrismMods/PrismLib/blob/main/bootstrap/PrismBootstrap.cs),
compiled into each mod, runs on the first launch:

1. It looks for `PrismLib.dll` in the shared `PrismLib` folder beside the mod folders.
2. It installs the mod's copy when the shared copy is missing or older. Without a copy in the mod, it downloads the
   release and verifies its SHA-256 hash.
3. It checks the release feed in the background. A newer version is used from the next launch.

The first Prism mod to load installs the library; the others use the loaded copy.

## Required Files

| File | Location | Purpose |
|---|---|---|
| `PrismBootstrap.cs` | Compiled into the mod | Installs and updates PrismLib. It never throws. |
| `PrismModHost.cs` | Compiled into the mod, if used | Paths and settings file for both loaders; see [Host Files with PrismModHost](#host-files-with-prismmodhost). |
| `PrismGate.cs`, `PrismSettingRows.cs`, `PrismShortcut.cs` | Compiled into the mod, if used | The [input gate](ui.md#input-gate), the [settings rows](ui.md#settings-rows-and-key-capture) and [shortcuts](keys.md#customizable-shortcuts). |
| `PrismLib.bundle` | Beside the mod (UnityModManager), or in its `UserData` folder (MelonLoader) | A copy of `PrismLib.dll`, installed when it is newer. The first launch needs no network. |
| `PrismLib.UI.dll` | In the mod folder (UnityModManager), or in `UserLibs/` (MelonLoader); with `PrismModHost`, see [Host Files with PrismModHost](#host-files-with-prismmodhost) | The interface half, an ordinary dependency. |
| `Facet.0.2.dll` | Beside `PrismLib.UI.dll` | The UI engine under PrismLib.UI. |

A UnityModManager mod named `MyMod` installs these folders:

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

- **Ship `PrismLib.dll` as `PrismLib.bundle`, never as `.dll`.** Mod loaders load every DLL in a mod folder or in
  `UserLibs`, which would create a second library with its own registry.
- **Under MelonLoader, place `PrismLib.UI.dll` in `UserLibs`, not in `Mods`.** Each DLL in `Mods` without a `MelonMod` produces a warning.
- **Include `PrismLib.UI.dll` and `Facet.0.2.dll` in the download.** Without them, the mod fails only on a player's machine.

## Get the DLLs

Each [PrismLib release](https://github.com/PrismMods/PrismLib/releases) carries the three DLLs. The release feed,
[`prismlib.json`](https://github.com/PrismMods/PrismLib/blob/main/prismlib.json), lists each file with its URL and SHA-256 hash:

```json
{
    "version": "1.1.4.0",
    "url": ".../v1.1.4.0/PrismLib.dll", "sha256": "...",
    "ui": { "url": ".../v1.1.4.0/PrismLib.UI.dll", "sha256": "..." },
    "facet": { "name": "Facet.0.2.dll", "url": ".../v1.1.4.0/Facet.0.2.dll", "sha256": "..." }
}
```

Publish a PrismLib release before a mod that needs it. GitHub caches the feed for a few minutes.
[Topaz's `lib/update-prismlib.sh`](https://github.com/PrismMods/Topaz/blob/main/lib/update-prismlib.sh) fetches the
files and verifies each hash before it replaces a file.

## Reference the DLLs

Reference the three DLLs with `Private` set to `False`, so that they are not copied to the build output, and compile the bootstrap into the mod:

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

Target .NET Framework 4.8. The release script copies `PrismLib.UI.dll` and `Facet.0.2.dll` into the download, and `PrismLib.dll` as `PrismLib.bundle`.

## Call the Bootstrap

Two calls run when the mod loads:

1. **`PrismBootstrap.SyncUi()`** runs before any code that names a PrismLib.UI type. It raises every mod folder's copy of
   PrismLib.UI, and its Facet copy, to the newest version present, because only one copy loads per session.
2. **`PrismBootstrap.Ensure(...)`** installs or updates `PrismLib.dll` and reports whether it can be used. Call it from the
   [bridge class](bridge.md), the only class that names `PrismLib.dll` types.

### Bootstrap Under UnityModManager

UnityModManager passes a `ModEntry` whose `Path` is the mod's own folder. The bundle sits in that folder, and the
mods root is its parent:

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

### Bootstrap Under MelonLoader

A MelonLoader mod is one DLL in `Mods/`, and its data lives in `UserData/<Mod>/`:

```csharp
public override void OnInitializeMelon()
{
    PrismLib.Bootstrap.PrismBootstrap.SyncUi();

    string data = Path.Combine(MelonEnvironment.UserDataDirectory, "MyMod");
    PrismBridge.Init(modsRoot: MelonEnvironment.ModsDirectory,
                     bundle: Path.Combine(data, "PrismLib.bundle"));
}
```

### Ensure Parameters

`PrismBootstrap.Ensure(log, minimum, modsRoot, bundle)` returns `true` when PrismLib is present and can be loaded.
Every parameter is optional.

| Parameter | Type | Meaning |
|---|---|---|
| `log` | `Action<string>` | Receives the bootstrap's messages, for example `MyLog.Info`. |
| `minimum` | `Version` | The oldest PrismLib the mod needs. An older installed copy is replaced from the feed. |
| `modsRoot` | `string` | The folder that holds the mod folders (`UMMMods`, `Mods` or `Plugins`). Always pass it: without it, the bootstrap guesses from its own location, which is wrong under UMMBridge or a versioned runtime folder. |
| `bundle` | `string` | The path of your `PrismLib.bundle`. By default, the bootstrap looks beside its own code. |

`Ensure` never throws. Every failure returns `false`, and the mod then runs on its own. It waits for the network only
when no usable copy exists, and then only briefly. Only the paths of the first call in a session are used.

## Host Files with PrismModHost

`PrismModHost` gives both loader builds one object with the mod's id, version, folders and loggers. Copy
`bootstrap/PrismModHost.cs` into the mod unchanged, and create it in the loader's entry point:

```csharp
// UnityModManager: entry.Path is the mod folder.
var host = PrismLib.Bootstrap.PrismModHost.Umm("MyMod", "1.2.0", entry.Path);

// MelonLoader: the game folder is the parent of the Mods folder.
var host = PrismLib.Bootstrap.PrismModHost.Melon("MyMod", "1.2.0",
    Path.GetDirectoryName(MelonEnvironment.ModsDirectory));
host.Log = LoggerInstance.Msg;
host.ResolvePayload();                 // then PrismBootstrap.SyncUi(), before any code that names a PrismLib.UI type
host.ImportUserFiles();
host.RetireUmmCopy();
```

The two builds keep their files in these folders:

| Folder | UnityModManager | MelonLoader |
|---|---|---|
| `Data`: settings and other files of the player | `<mods root>/MyMod/` | `UserData/MyMod/` |
| `Payload`: files of the release, with `PrismLib.bundle` | `<mods root>/MyMod/` | `Mods/MyModFiles/` |
| `PrismLib.UI.dll` and `Facet.0.2.dll` | `<mods root>/MyMod/` | `Mods/MyModFiles/Runtime/versions/UserLibs/`, with a `manifest.json` in `Mods/MyModFiles/` |
| Start of the archive name (`AssetPrefix`) | `MyMod` | `ML-MyMod` |

- **`LoadSettings<T>()`** reads `Settings.xml` from the player's folder, or returns defaults. **`SaveSettings<T>(settings)`** writes it.
  The file uses the format of UnityModManager's `ModSettings`, so either build reads the other's file.
- **`ImportUserFiles()`** copies the player's files from the other build while this one has no settings file, and never
  overwrites a file. Call it before the settings load.
- **`RetireUmmCopy()`** renames the `Info.json` of the mod's UnityModManager copy, so that only the MelonLoader build runs.
- **`Reload`** is `null` for a loader that cannot reload mods.

## File Locations

- The shared folder `<mods root>/PrismLib/` holds `PrismLib.dll` and [`settings.txt`](settings.md#prismlib-settings).
- `PrismLib.UI.dll` is resolved beside the mod, then in the shared folder, then in `<game>/UserLibs`.
