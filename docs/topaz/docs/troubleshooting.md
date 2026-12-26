# Troubleshooting

To check whether Topaz causes a problem, turn off **Mod enabled** in the [settings menu](menu.md#settings-menu) and try
again.

## Failed Updates

The message **Update failed** shows the reason. Try again from the **Updates** page of the menu, or install the new version
by hand:

1. On the **Updates** page, click **Open in browser** next to **Releases page**.
2. Close the game.
3. Follow the steps to [install Topaz](install.md) again with the new file.

!!! warning "Move the new files into the existing folder"
    In Finder on macOS, replacing the `Topaz` folder deletes your settings in it. Open both folders and move the new files
    into the old folder instead.

## Duplicate Installations

Topaz shows a window titled **Topaz — duplicate install found** when it exists in both `Mods` and `UMMMods`, a folder that
only MelonLoader uses.

1. Click the mod loader that you use: **UMM (Mods)** or **MelonLoader (UMMMods)**.
2. Click **Delete unused copy**.
   Your settings, key counts and attempts move to the copy that you keep, if necessary.
3. Click **Close**, and restart the game if the window asks you to.

**Keep both** closes the window and does not ask again.

## Report a Problem

1. Open the settings menu, and click **Report** in its title bar.
2. Describe what went wrong. You can add your Discord name if you want a reply.
3. Click **Send**, then confirm.
   The window shows the ID of your report, which is copied for you.

The report contains the logs of Topaz, the game and the mod loader. Your home folder, user name and Steam ID are removed
before it is sent.

## Log Files

A **log** is a text file in which a program records what it did. Send the logs yourself only if you cannot use **Report**, for
example because the game does not start. To read the log of Topaz in the game, click **View log** on
**Misc → Performance & Debug**.

| Log | Location |
|-----|-------------|
| Topaz | `TopazLog.txt` in the [Topaz folder](install.md#files-and-folders) |
| Celestine | `celestine/Logs/latest.log` in the [game folder](install.md#find-your-game-folder) |
| MelonLoader | `MelonLoader/Latest.log` in the game folder |
| UnityModManager | `UnityModManager/Log.txt` in the `Managed` folder of the game |
| The game, on Windows | `%USERPROFILE%\AppData\LocalLow\7th Beat Games\A Dance of Fire and Ice\Player.log` |
| The game, on macOS | `~/Library/Logs/7th Beat Games/A Dance of Fire and Ice/Player.log` |
| The game, on Linux | `~/.config/unity3d/7th Beat Games/A Dance of Fire and Ice/Player.log` |

To open the game's log on Windows:

1. Press `Windows+R`.
2. Paste `%USERPROFILE%\AppData\LocalLow\7th Beat Games\A Dance of Fire and Ice` and press `Enter`.
   File Explorer shows the folder that contains `Player.log`.

To open the game's log on macOS:

1. In Finder, open the **Go** menu and choose **Go to Folder**.
2. Paste `~/Library/Logs/7th Beat Games/A Dance of Fire and Ice` and press `Return`.
   Finder shows the folder that contains `Player.log`.
