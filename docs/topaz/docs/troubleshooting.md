# Troubleshooting

This page explains how to turn Topaz off, save and restore your settings, find the logs for a bug report,
and fix an install or update that went wrong.

## Turn Topaz off

The **Mod enabled** switch turns Topaz off without unloading it. While it is off, the game looks and plays
as it does without the mod, the settings menu and the update check still work, and Topaz stays off after
a restart.

1. Press `Alt+T` (on a Mac, `Option+T`), then click **Settings**.
2. Below the list on the left, click the **Mod enabled** switch.
   The overlay, the key viewer and every change to the game's UI disappear.
3. Click the switch again to turn Topaz back on.

To unload Topaz completely, turn it off in the mod loader instead: in the UnityModManager window, or by
removing the `Topaz` folder.

## Settings profiles

A **profile** is a saved copy of all Topaz settings. Topaz includes two built-in profiles, **Default** and
**Azure**. Your own profiles are `.xml` files in the `Profiles` folder inside the `Topaz` folder.

### Example: Save your settings before you experiment

1. Press `Alt+T` (on a Mac, `Option+T`), then click **Settings**.
2. In the list on the left, click **Appearance**.
3. In the **Profiles** section, click the **New profile name** field and type a name, for example
   `My setup`.
4. Click **Save** next to **Save current settings as profile**.
   **My setup** appears in the profile list.
5. Change any settings you like.
6. To go back, click **Load** next to **My setup**.
   Topaz reloads, and every setting returns to the saved state. The profile in use is marked
   **Active**.

Each profile you saved has a **Delete** button; the built-in profiles do not. **Open profiles folder**
opens the folder in File Explorer or Finder, so that you can copy a profile or share it. After you add a
file to that folder by hand, click **Rescan** next to **Rescan profiles folder**.

## Topaz logs

A **log** is a text file in which a program records what it did. When you report a problem, include the
logs listed below.

### Read the log in the game

1. Press `Alt+T` (on a Mac, `Option+T`), then click **Settings**.
2. In the list on the left, click **Misc**, then click the **Misc** tab.
3. In the **Debug** section, click **Open** next to **View log**.
   The **Prism · Debug** window opens and shows the log of Topaz. `Alt+D` (on a Mac, `Option+D`) opens
   the same window.

To reload Topaz without restarting the game, turn on **Debug mode** in the same section, then click
**Reload** next to **Force reload**.

### Log files

To open your game folder, follow [Find your game folder](install.md#find-your-game-folder).

| Log | Where to find it |
|-----|------------------|
| Topaz | `TopazLog.txt` in the `Topaz` folder: `Mods/Topaz/` with UnityModManager, `UMMMods/Topaz/` with MelonLoader. |
| UnityModManager | `UnityModManager/Log.txt` in the game's `Managed` folder. |
| MelonLoader | The newest file in `MelonLoader/Logs/` in the game folder. |
| Unity (macOS) | `~/Library/Logs/7th Beat Games/A Dance of Fire and Ice/Player.log` |

To open the Unity log on macOS:

1. In Finder, open the **Go** menu and choose **Go to Folder**.
2. Paste `~/Library/Logs/7th Beat Games/A Dance of Fire and Ice/` and press `Return`.
   Finder shows the folder that contains `Player.log`.

## Topaz is installed twice

UnityModManager loads Topaz from `Mods/Topaz`, and MelonLoader with UMMBridge loads it from
`UMMMods/Topaz`. If both folders exist, Topaz shows a popup titled **Topaz — duplicate install found**.

1. Click the mod loader you use: **UMM (Mods)** or **MelonLoader (UMMMods)**.
   The popup asks whether to delete the copy that the other mod loader would use.
2. Click **Delete unused copy**.
   Topaz deletes the other copy. If that copy was the one running, Topaz first moves your settings, key
   counts and attempts to the copy you keep, and tells you to restart the game with the mod loader you
   chose.
3. Click **Close**.

**Keep both** closes the popup and does not ask again.

## The update fails

If **Update now (requires restart)** fails, the popup says **Install failed** and shows the reason.

1. Click **Manual update** in the popup.
   The releases page opens in your browser. You can also open it from **Misc → Misc**: in the **Updates**
   section, click **Open** next to **Open releases page**.
2. Download the new `Topaz.zip` and move its `Topaz` folder over your copy, as described in
   [Update Topaz](install.md#update-topaz).

## Memory and performance

**Misc → Misc** has an **Optimizations** section. Its **Optimizations** switch turns all of them on or off;
the arrow next to it opens the list of individual optimizations. Most of them are on by default. The
section also shows **RAM savings (last scene load)**, the memory that Topaz freed at the last scene load.
