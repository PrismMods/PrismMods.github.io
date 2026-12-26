# Install and Reference

This page covers how the DLL reaches players, how to build against it, and what your mod ships. The steps for
creating a host and window come next, in [Use It from a Mod](quickstart.md).

## Player Installation

A mod that uses Facet ships `Facet.0.2.dll` beside its own DLL. Players do not install Facet by hand. The Prism mods
do this, and [PrismLib](/docs/prismlib/install/) keeps each mod folder's copy up to date.

## Standalone Mod

Facet can also run as a mod of its own, the **Facet Gallery**, which shows one of every control and part. There is no
published release of it. To build it, run `./release.sh` in the [Facet repository](https://github.com/PrismMods/Facet).
The script creates `dist/Facet-ML.zip` and `dist/Facet-UMM.zip`. Install one of the two archives:

- **MelonLoader.** `Facet-ML.zip` contains `UserLibs/Facet.0.2.dll` and `Mods/Facet.Mod.dll`. Unzip it into the game
  folder. Press F8 in game to open the Gallery.
- **UnityModManager.** `Facet-UMM.zip` contains the folder `Facet/`. Place that folder under `Mods/`, or under
  `UMMMods/` on the Mac Steam layout.

Install only one of the two. Within one minor version, the first copy of Facet that loads is the copy every mod uses.

## Obtain the DLL

Either of these gives you `Facet.0.2.dll`:

- **From a PrismLib release.** Each [PrismLib release](https://github.com/PrismMods/PrismLib/releases) includes
  `Facet.0.2.dll`. The update feed, [`prismlib.json`](https://github.com/PrismMods/PrismLib/blob/main/prismlib.json),
  lists the file under `facet` with its SHA-256 checksum, so a build script can verify the download.
- **From the source.** Run `dotnet build Facet/Facet.csproj -c Release` in the Facet repository. The DLL is written to
  `Facet/bin/Release/netstandard2.1/Facet.0.2.dll`. The build compiles against Unity 2022.3 modules from NuGet, so no
  game installation is required.

## Reference the DLL

Facet targets `netstandard2.1`, which a .NET Framework 4.8 project can reference directly. Set `Private` to `False`, so
the build does not copy the DLL into your output folder:

```xml
<ItemGroup>
  <Reference Include="Facet.0.2">
    <HintPath>lib/Facet.0.2.dll</HintPath>
    <Private>False</Private>
  </Reference>
</ItemGroup>
```

The project also needs the game's `netstandard.dll` and the Unity modules that Facet's types come from. `$(Managed)`
is the game's `Managed` folder. These are the references that PrismLib.UI uses:

```xml
<ItemGroup>
  <Reference Include="netstandard"><HintPath>$(Managed)/netstandard.dll</HintPath><Private>False</Private></Reference>
  <Reference Include="UnityEngine.CoreModule"><HintPath>$(Managed)/UnityEngine.CoreModule.dll</HintPath><Private>False</Private></Reference>
  <Reference Include="UnityEngine.UIElementsModule"><HintPath>$(Managed)/UnityEngine.UIElementsModule.dll</HintPath><Private>False</Private></Reference>
  <Reference Include="UnityEngine.TextCoreTextEngineModule"><HintPath>$(Managed)/UnityEngine.TextCoreTextEngineModule.dll</HintPath><Private>False</Private></Reference>
</ItemGroup>
```

At run time Facet uses the game's UI Toolkit (`UnityEngine.UIElementsModule`).

## Ship the DLL

Place `Facet.0.2.dll` beside your mod's DLL. Under UnityModManager, that is your mod's folder. Under MelonLoader, it is
the game's `UserLibs/` folder:

```text
UnityModManager                      MelonLoader
Mods/                                Mods/
  MyMod/                               MyMod.dll
    Info.json                        UserLibs/
    MyMod.dll                          Facet.0.2.dll
    Facet.0.2.dll
```

Alternatively, your mod can depend on the standalone Facet mod and ship no copy.

- **Never rename the DLL or merge it into your assembly.** The file name carries the minor version, which lets mods built
  against different minor versions load side by side.
- **A 0.2.x copy runs a mod built against 0.2.0.** A patch release removes and changes no public API. See
  [Versions and Coexistence](compatibility.md).
