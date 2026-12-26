# Common Pitfalls

These mistakes have broken real Prism mods. Most appear only on a player's machine, where every file is already installed.
Each row names the page that states the rule.

| Mistake | Effect | Rule |
|---|---|---|
| A PrismLib type in a field, or in a method outside the bridge | The mod fails to load with a `TypeLoadException` | [Rules for Referencing PrismLib Types](bridge.md#rules-for-referencing-prismlib-types) |
| A bridge method that names PrismLib types without a `NoInlining` attribute | The method's types resolve in the caller, and the mod fails to load | [Rules for Referencing PrismLib Types](bridge.md#rules-for-referencing-prismlib-types) |
| Releasing a bridge without running `tools/check-bridge.sh` | A failure appears only where PrismLib is absent | [Check the Bridge Before Release](bridge.md#check-the-bridge-before-release) |
| `PrismLib.dll` shipped as a `.dll` | Mod loaders load a second library with its own registry | [Required Files](install.md#required-files) |
| `PrismLib.UI.dll` in `Mods`, under MelonLoader | Warnings for each file without a `MelonMod` | [Required Files](install.md#required-files) |
| `PrismLib.UI.dll` or `Facet.0.2.dll` left out of the download | The mod fails only on players' machines | [Required Files](install.md#required-files) |
| A mod released before the PrismLib release it needs | The minimum version is not in the feed yet | [Get the DLLs](install.md#get-the-dlls) |
| An older PrismLib.UI loaded first, and a newer member used | A missing member throws | [Rules for PrismLib.UI Types](bridge.md#rules-for-prismlibui-types) |
| `DescribeSettings` or `DescribeLayout` called more than once | The earlier entries are removed | [Describe Settings](settings.md#describe-settings); [Movable Elements](diagnostics.md#movable-elements) |
| An `Action` setting without a `Get` | The entry is skipped | [Describe Settings](settings.md#describe-settings) |
| A claim treated as enforced | Nothing stops a write without a claim | [Claim State](claims.md#claim-state) |
| Shutdown that leaves claims, keys, settings or layout targets behind | Stale entries stay in every window | [Example: Write a Complete Bridge Class](bridge.md#example-write-a-complete-bridge-class) |
| Own input polls outside `InputGate.Exempt` | The mod's keys are hidden while a Prism window is open | [Input Gate](ui.md#input-gate) |
| Alt chords read through `Input` on a Mac | Some letters are dropped while Option is held | [Read Alt Chords on a Mac](keys.md#read-alt-chords-on-a-mac) |
| A mod hotkey on a Ctrl chord | It clashes with the level editor's shortcuts | [Prism Mod Shortcuts](keys.md#prism-mod-shortcuts) |
| Mod settings copied to PrismLib.UI once, not every frame | Changes in the settings do not reach the windows | [Apply Settings Every Frame](settings.md#apply-settings-every-frame) |

The windows are Facet windows, so [Facet's common pitfalls](/docs/facet/gotchas/) apply to them as well.
