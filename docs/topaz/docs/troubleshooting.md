# Troubleshooting

## Turning Topaz off

The switch under the tabs turns Topaz off without unloading it. The game then looks and plays as it does without the mod. The settings panel and the update check still work, and Topaz stays off after a restart.

To unload Topaz, turn it off in the UMM menu.

## Profiles

A profile saves all of Topaz's settings. Open **Appearance → Profiles**, type a name and press **Save current settings as profile**. Press **Load** to switch to a profile.

Profiles are `.xml` files. **Open profiles folder** shows them, so you can copy or share them.

## Logs

**Misc → View log** opens the log in the game. To reload Topaz without restarting, turn on **Misc → Debug mode** and press **Force reload**.

Include these files when you report a problem. To find the game folder, right-click the game in Steam and choose **Manage → Browse local files**.

| Log | Where |
|-----|-------|
| Topaz | `TopazLog.txt` in the mod folder: `Mods/Topaz/` with UnityModManager, `UMMMods/Topaz/` with MelonLoader. |
| UnityModManager | `UnityModManager/Log.txt` in the game's `Managed` folder. |
| MelonLoader | The newest file in `MelonLoader/Logs/` in the game folder. |
| Unity (macOS) | `~/Library/Logs/7th Beat Games/A Dance of Fire and Ice/Player.log` |

## Two copies installed

UnityModManager loads Topaz from `Mods/Topaz`, and MelonLoader with UMMBridge loads it from `UMMMods/Topaz`. If both exist, Topaz asks which loader you use and offers to delete the other copy. If that copy is the one running, Topaz first moves your settings, key counts and attempts to the copy you keep.

## An update fails

Choose **Manual update** in the popup, or **Misc → Updates → Open releases page**. Then extract the new `Topaz.zip` over your copy. See [Updating](install.md#updating).

## Memory and performance

The **Misc** tab has an **Optimizations** section. Most of it is on by default. It also shows how much memory Topaz freed at the last scene load.
