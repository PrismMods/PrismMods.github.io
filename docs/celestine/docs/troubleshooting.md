# Troubleshooting

Many problems also appear on the **Home** tab and in the
[Installation check](loaders.md#installation-check), with a button that fixes them. Look there first. If a
fix does not help, [send a problem report](#send-a-problem-report).

## Blocked App on macOS

macOS warns that it cannot verify the developer of Celestine Client. Follow
[Allow the App to Open](install.md#allow-the-app-to-open).

## Failed Launch on Linux

Double-clicking `adofai_mod_installer` shows no window. Celestine Client needs GTK 3 and WebKitGTK 4.1,
version 2.40 or later.

1. Install WebKitGTK 4.1 with the command for your distribution, as described in
   [Install on Linux](install.md#install-on-linux).
2. Open a terminal in the `adofai-mod-installer` folder, and run `./adofai_mod_installer`.
   If the window still does not open, the terminal shows the reason. Include it in a problem report.

## Undetected Game

The window says **ADOFAI was not found** and **Searched in …** with a folder. Check that the game is
installed in Steam, then click **Check again**. If the game is in another folder or on another drive:

1. Click **Choose game folder…**.
2. Click the folder named `A Dance of Fire and Ice` once.
3. Click **Choose**.

To find that folder, open Steam, right-click **A Dance of Fire and Ice**, then click **Manage** >
**Browse local files**.

## Inactive Mods

The game starts, but no mod works.

1. Open the **Home** tab. If it says **No mod loader is installed, so mods will not load**, click
   **Set up mods** and [install one](loaders.md#install-a-mod-loader).
2. If it says **Steam does not start Celestine, so mods will not load** (with your mod loader's name), click
   **Fix**, then **Fix** again in the message. Steam closes and opens again.
3. Start the game from Steam or from **Play**, not by opening the game's program.
4. Open the **Installed** tab, and check that the mods are on and report no errors.

[Without Steam](playing.md#start-the-game-without-steam), only Celestine loads mods.

## Unverified Game Files

On an Apple silicon Mac, the **Loader** tab says **Game files need to be verified**. An earlier Unity Mod
Manager installation removed a part of the game that native mod loaders need.

1. Click **Verify in Steam**.
   Steam checks the game files and downloads the missing part.
2. Wait until Steam finishes.
3. In Celestine Client, click **Check again**.

## Startup Crash

On macOS, the installation check says **macOS blocks the game because its signature is damaged, so it closes
right after starting**.

1. Click **Fix**, or **Verify in Steam** when that is the only button.
2. If Celestine Client says **The game's signature could not be repaired**, verify the game files: in Steam,
   right-click **A Dance of Fire and Ice**, choose **Properties**, click **Installed Files**, then
   **Verify integrity of game files**.

If the check says **Steam did not close properly**, click **Restart Steam**.

## Unresponsive Tab and F Keys

On macOS, `Tab` and the F keys stop working in the game, or Celestine Client says **macOS blocked async input
at the last launch.** The game has lost the **Input Monitoring** permission, for example after **Set up** for
CamDisplay. Follow [Asynchronous Input](loaders.md#asynchronous-input).

## Mod Errors

The **Installed** tab shows **1 mod reported errors during the last game session**, or Celestine's menu shows
a red or yellow dot.

1. In the **Installed** tab, click **Details** under the mod's name to read the error.
2. Click **Disable** next to it, for example **Disable Topaz**.
3. Check the mod's row for a red line about the game version, and for **Update**. If an update exists,
   install it, and turn the mod on again.
4. If the error remains, send it to the mod's author, or [send a problem report](#send-a-problem-report).

Celestine turns off a mod that made the game close while starting. See [Safe Start](celestine.md#safe-start).

## Duplicate Installations

The installation check says that a mod **is installed more than once, and every copy is loaded.** Two copies
can conflict and crash the game.

1. Click **Show**.
2. Click **Remove** on the copy that you do not want, and confirm.

## Proton Build Error

On Linux, installing a mod loader stops with **This is the Windows (Proton) build.** Mod loaders need the
Linux version of the game.

1. In Steam, right-click **A Dance of Fire and Ice**, and choose **Properties**.
2. Click **Compatibility**, and turn off the Steam Play compatibility tool.
3. Wait until Steam downloads the Linux version.
4. Install the mod loader again.

## Unavailable Mod List

The **Browse** tab says **Could not load the mod list.** or **Can't reach the mod list.**

1. Check your internet connection.
2. Click **Retry**.

## Incompatible Mods After a Game Update

After Steam updates the game, mods fail to load or the game crashes.

1. Open the **Installed** tab, and update the mods with red lines about the game version.
2. If problems remain, [uninstall the mod loader](loaders.md#reinstall-update-or-uninstall).
3. When your mods support the new game version, install the mod loader again.

You can also [add the previous game version](instances.md#older-game-versions) and play it until your mods
are updated.

## Log Files

A **log** is a text file in which a program records what it did. Include these logs when you report a problem
by hand:

| Log | Location |
|---|---|
| Unity (macOS) | `~/Library/Logs/7th Beat Games/A Dance of Fire and Ice/Player.log` |
| Unity (Linux) | `~/.config/unity3d/7th Beat Games/A Dance of Fire and Ice/Player.log` |
| Celestine | `celestine/Logs/latest.log` in the game folder |
| Other mod loaders | **⋯** > **Open log** on the **Installed** tab. |

To open a folder whose path starts with `~` on macOS:

1. In Finder, open the **Go** menu and choose **Go to Folder**.
2. Paste the path without the file name, for example `~/Library/Logs/7th Beat Games/A Dance of Fire and Ice/`,
   and press `Return`.
   Finder shows the folder that contains `Player.log`.

## Send a Problem Report

A problem report sends your description, the logs and details of your setup to the developers of Celestine
Client.

1. Click **Report** at the top right of the window.
2. Under **What went wrong?**, describe what you did, what you expected and what happened.
3. If you want a reply, type your Discord name in **Discord name (optional, for a reply)**.
4. To see what will be sent, open the sections under **What will be sent**.
5. Click **Send**.
   The window says **Report sent. Your report ID is**, followed by the ID.
6. Click **Copy**, and keep the ID. Give it to the developers when you talk about the problem.

If sending fails, the window says why and offers **Save report as file**. Then click **Show in folder** and
share the file another way. A report can be at most 5 MB.

### Contents of a Report

A report contains:

- your description and, if you entered it, your Discord name;
- the version of Celestine Client, your operating system and processor type;
- the game version and folder, the mod loader and the game's Steam launch options;
- the installed mods, disabled mods and queued changes;
- your 10 most recent changes to mods;
- the recent part of `Player.log` and the mod loader's log.

Your home folder is replaced with `~`, your user name with `<user>`, and your Steam IDs with `<steamid>`.

From a terminal, run `cmm report --note "what went wrong"`.
