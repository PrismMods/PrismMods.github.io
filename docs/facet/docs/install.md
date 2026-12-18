# Install and reference

## Players

A player never installs Facet by hand for a mod that uses it: the mod ships `Facet.0.2.dll` beside its
own DLL. The Prism mods do this, and [PrismLib](/docs/prismlib/install/) keeps every mod folder's copy
up to date.

## The standalone mod

Facet also runs as a mod of its own, the **Facet Gallery**, with one of every control and part. There
is no published release yet: build it from the source with `./release.sh` in the
[Facet repository](https://github.com/PrismMods/Facet), which stages `dist/Facet-ML.zip` and
`dist/Facet-UMM.zip`. Unzip one into the game folder:

- **MelonLoader:** `Facet-ML.zip` holds `UserLibs/Facet.0.2.dll` and `Mods/Facet.Mod.dll`. Press F8 in
  game for the Gallery.
- **UnityModManager:** `Facet-UMM.zip` holds `Facet/` (`Facet.Mod.dll`, `Facet.0.2.dll`, `Info.json`),
  which goes under `Mods/` (or `UMMMods/` on the Mac/Steam layout).

Never install both: within one minor, the first copy loaded wins.

## Get the DLL

Either of these gives you `Facet.0.2.dll`:

- **A PrismLib release.** Each [PrismLib release](https://github.com/PrismMods/PrismLib/releases) carries
  `Facet.0.2.dll` as an asset, and its feed,
  [`prismlib.json`](https://github.com/PrismMods/PrismLib/blob/main/prismlib.json), lists it under
  `facet` with its SHA-256.
- **The source.** `dotnet build Facet/Facet.csproj -c Release` in the Facet repository writes
  `Facet/bin/Release/netstandard2.1/Facet.0.2.dll`. It compiles against Unity 2022.3's modules from
  NuGet, so it needs no game install.

## Reference it

Facet targets `netstandard2.1`, which a .NET Framework 4.8 mod project references as is:

```xml
<ItemGroup>
  <Reference Include="Facet.0.2">
    <HintPath>lib/Facet.0.2.dll</HintPath>
    <Private>False</Private>
  </Reference>
</ItemGroup>
```

At run time it needs the game's runtime UI Toolkit (`UnityEngine.UIElementsModule`). Facet is built
against Unity 2022.3 and tested in game on Unity 6000.3.

## Ship it

- Put `Facet.0.2.dll` beside your mod's DLL: in your mod folder under UnityModManager, in `UserLibs/`
  under MelonLoader. Or depend on the standalone Facet mod and ship nothing.
- **Never rename it or merge it into your own assembly.** The file name carries the minor version,
  which is what lets mods built against different minors load side by side.
- A newer 0.2.x runs every mod built against 0.2.0; see
  [Versions and coexistence](compatibility.md).
