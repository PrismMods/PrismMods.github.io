# Install and reference

This page explains how players receive Facet, how you obtain the DLL to build against, how to reference it
from your project, and what to ship with your mod.

## Player installation

Players do not install Facet by hand for a mod that uses it. The mod ships `Facet.0.2.dll` beside its own
DLL. The Prism mods do this, and
[PrismLib](/docs/prismlib/install/) keeps each mod folder's copy up to date.

## Standalone mod

Facet can also run as a mod of its own, the **Facet Gallery**, which shows one of every control and part.
There is no published release of it yet. To build it, run `./release.sh` in the
[Facet repository](https://github.com/PrismMods/Facet); the script stages `dist/Facet-ML.zip` and
`dist/Facet-UMM.zip`. Unzip one of the two archives into the game folder:

- **MelonLoader.** `Facet-ML.zip` contains `UserLibs/Facet.0.2.dll` and `Mods/Facet.Mod.dll`. Press F8 in
  game to open the Gallery.
- **UnityModManager.** `Facet-UMM.zip` contains the folder `Facet/` (`Facet.Mod.dll`, `Facet.0.2.dll` and
  `Info.json`). Place that folder under `Mods/`, or under `UMMMods/` on the Mac Steam layout.

Install only one of the two. Within one minor version, the first copy of Facet that loads is the copy that
every mod uses.

## Obtain the DLL

Either of the following gives you `Facet.0.2.dll`:

- **From a PrismLib release.** Each [PrismLib release](https://github.com/PrismMods/PrismLib/releases)
  carries `Facet.0.2.dll` as an asset. Its update feed,
  [`prismlib.json`](https://github.com/PrismMods/PrismLib/blob/main/prismlib.json), lists the file under
  `facet` together with its SHA-256 checksum, so a build script can verify the download.
- **From the source.** Run `dotnet build Facet/Facet.csproj -c Release` in the Facet repository. The
  command writes `Facet/bin/Release/netstandard2.1/Facet.0.2.dll`. It compiles against Unity 2022.3's
  modules from NuGet, so no game installation is required.

## Reference the DLL

Facet targets `netstandard2.1`, which a .NET Framework 4.8 mod project can reference directly. Add a
reference to the DLL and set `Private` to `False`, so that the build does not copy it into your output
folder by accident:

```xml
<ItemGroup>
  <Reference Include="Facet.0.2">
    <HintPath>lib/Facet.0.2.dll</HintPath>
    <Private>False</Private>
  </Reference>
</ItemGroup>
```

A .NET Framework project that uses Facet's types also needs the game's `netstandard.dll` and the Unity
modules that those types come from. The following references are the ones PrismLib.UI uses; `$(Managed)`
stands for the game's `Managed` folder, which holds the game's assemblies:

```xml
<ItemGroup>
  <Reference Include="netstandard"><HintPath>$(Managed)/netstandard.dll</HintPath><Private>False</Private></Reference>
  <Reference Include="UnityEngine.CoreModule"><HintPath>$(Managed)/UnityEngine.CoreModule.dll</HintPath><Private>False</Private></Reference>
  <Reference Include="UnityEngine.UIElementsModule"><HintPath>$(Managed)/UnityEngine.UIElementsModule.dll</HintPath><Private>False</Private></Reference>
  <Reference Include="UnityEngine.TextCoreTextEngineModule"><HintPath>$(Managed)/UnityEngine.TextCoreTextEngineModule.dll</HintPath><Private>False</Private></Reference>
</ItemGroup>
```

At run time Facet needs the game's runtime UI Toolkit (`UnityEngine.UIElementsModule`). Facet is built
against Unity 2022.3 and is tested in game on Unity 6000.3.

## Ship the DLL

Place `Facet.0.2.dll` beside your mod's DLL. Under UnityModManager that is your mod's own folder; under
MelonLoader it is the game's `UserLibs/` folder. The two layouts look like this:

```text
UnityModManager                      MelonLoader
Mods/                                Mods/
  MyMod/                               MyMod.dll
    Info.json                        UserLibs/
    MyMod.dll                          Facet.0.2.dll
    Facet.0.2.dll
```

As an alternative, your mod can depend on the standalone Facet mod and ship no copy of its own.

Two rules apply to the file itself:

- **Never rename the DLL, and never merge it into your own assembly.** The file name carries the minor
  version, and that is what allows mods built against different minor versions to load side by side.
- **Any 0.2.x release runs a mod built against 0.2.0.** A patch release adds no public API, so whichever
  0.2 copy loads first has every member that a 0.2 mod uses. See
  [Versions and coexistence](compatibility.md).
