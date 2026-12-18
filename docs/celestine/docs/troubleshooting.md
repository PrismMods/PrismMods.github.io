# Troubleshooting

This page lists common problems with Celestine Client and its mod loaders, what you see when they happen,
and how to fix them. If your problem is not here, or the fix does not help,
[send a problem report](#send-a-problem-report).

Many problems also appear on the **Home** tab and in the **Installation check** on the **Loader** tab,
each with a button that fixes it. Look there first; see [Installation check](loaders.md#installation-check).

## macOS refuses to open Celestine Client

macOS warns that it cannot verify the developer of Celestine Client, and does not open it. This happens
because Celestine Client is not notarized by Apple. Follow
[Allow the app to open](install.md#allow-the-app-to-open).

If macOS reports malware, or says that the app is damaged, do not open it. Delete it, and download it again
from the [releases page](https://github.com/PrismMods/CelestineClient/releases/latest).

## Celestine Client does not open on Linux

Double-clicking `adofai_mod_installer` shows no window. Celestine Client needs GTK 3 and WebKitGTK 4.1,
version 2.40 or later.

1. Install WebKitGTK 4.1 with the command for your distribution, as described in
   [Install on Linux](install.md#install-on-linux).
2. Open a terminal in the `adofai-mod-installer` folder, and run `./adofai_mod_installer`.
   If the window still does not open, the terminal shows the reason. Include it in a problem report.

## ADOFAI was not found

Celestine Client says **ADOFAI was not found** and **Searched in …** with a folder.

Celestine Client looks in every Steam library folder. Check that the game is installed in Steam, then click
**Check again**.

If the game is in another folder or on another drive, choose its folder:

1. Click **Choose game folder…**.
2. Click the folder named `A Dance of Fire and Ice` once.
3. Click **Choose**.

Celestine Client then shows your game. If the folder does not hold the game, Celestine Client says
**ADOFAI is not in …**; choose the folder again. To find the folder, open Steam, right-click
**A Dance of Fire and Ice**, then click **Manage** > **Browse local files**. The folder that opens is the one to
choose.

## Mods do not load

The game starts, but no mod works.

1. Open the **Home** tab. If it says **No mod loader is installed, so mods will not load**, click
   **Install a loader** and install one; see [Mod loaders](loaders.md).
2. If the **Home** tab says **Steam does not start Celestine, so mods will not load** (with your mod loader's
   name), click **Fix**. Steam closes and opens again with the correct launch options.
3. Start the game from Steam or from **Play**, not by opening the game's program directly. A game started
   directly, without Steam's launch options, starts without the mod loader.
4. Open the **Installed** tab, and check that the mods are on, and that no mod reports errors.

If you started the game with **Continue without Steam**, only Celestine loads mods. With another mod
loader, start the game with Steam.

## Game files need to be verified

On an Apple Silicon Mac, the **Loader** tab says **Game files need to be verified**, or the installation
check says that the mod loader cannot run because the game is missing its Apple Silicon component. An
earlier installation of Unity Mod Manager for game version 2 removed that part of the game, and native mod
loaders need it.

1. Click **Verify in Steam**.
   Steam checks the game's files and downloads the missing part. In Steam, you can start the same check
   yourself: right-click **A Dance of Fire and Ice**, choose **Properties**, click **Installed Files**, and
   click **Verify integrity of game files**.
2. Wait until Steam finishes.
3. In Celestine Client, click **Check again**.
   The message disappears, and the **Loader** tab lists the mod loaders.

## Game closes right after it starts

On macOS, the installation check says **macOS blocks the game because its signature is damaged, so it
closes right after starting**.

1. Click the button next to the message.
    - **Fix** repairs the game's signature. Celestine Client then says **The game's signature was
      repaired.**
    - **Verify in Steam** starts Steam's check of the game files, which restores the original game.
2. If Celestine Client says **The game's signature could not be repaired**, click **Verify in Steam**, and
   wait until Steam finishes.

If the check says **Steam did not close properly. The game cannot start until Steam is restarted**, click
**Restart Steam**. Downloads and running Steam games are interrupted.

## Tab and F keys do not work in the game

On macOS, `Tab` and the F keys stop working in the game, or Celestine Client says **macOS blocked async
input at the last launch.** The game has lost the **Input Monitoring** permission, for example after
**Set up** for CamDisplay signed the game again. Allow it again as described in
[Asynchronous input](loaders.md#asynchronous-input), then restart the game.

## Mod reports errors

The **Installed** tab shows **1 mod reported errors during the last game session**, or the in-game menu of
Celestine shows a red or yellow dot next to a mod.

1. Open the **Installed** tab, and read the error under the mod's name.
2. Click **Disable** next to the mod's name in that box, for example **Disable Topaz**.
   The mod turns off, and the game starts without it.
3. Check the mod's row for a red line about the game version, and for an **Update** button. If an update
   exists, install it, and turn the mod on again.
4. If the error remains, send the error to the mod's author, or
   [send a problem report](#send-a-problem-report).

Under Celestine, a mod that made the game close while it was starting is turned off by itself at the next
start. See [Safe start](celestine.md#safe-start).

## Mod is installed twice

The installation check says that a mod **is installed more than once, and every copy is loaded.** Two
copies of one mod can conflict and crash the game.

1. Click **Show**.
   The **Installed** tab opens. The mod appears twice.
2. Click **Remove** on the copy you do not want, and confirm.

## Mod loader install reports a Proton build

On Linux, installing a mod loader stops with **This is the Windows (Proton) build.** Steam is running the
Windows version of the game through Proton, and the mod loaders need the Linux version.

1. In Steam, right-click **A Dance of Fire and Ice**, and choose **Properties**.
2. Click **Compatibility**, and turn off the Steam Play compatibility tool for the game.
3. Wait until Steam downloads the Linux version of the game.
4. Install the mod loader again.

## Mod list does not load

The **Browse** tab says **Could not load the mod list.**, and the bottom-left corner of the window says
**Mod list not loaded**. Celestine Client needs an internet connection to load the mod lists.

1. Check your internet connection.
2. Click **Retry**.

## Mods stop working after a game update

After Steam updates the game, mods fail to load or the game crashes. Mods often need an update for a new
game version.

1. Open the **Installed** tab, and look for red lines about the game version.
2. Uninstall the mod loader on the **Loader** tab.
3. When your mods support the new game version, install the mod loader again, and update your mods.

On macOS and Linux, you can also add the previous game version as an instance and play it until your mods are
updated; see [Instances and profiles](instances.md).

## Log files

A **log** is a text file in which a program records what it did. When you report a problem by hand, include
these logs:

| Log | Where to find it |
|---|---|
| Unity (macOS) | `~/Library/Logs/7th Beat Games/A Dance of Fire and Ice/Player.log` |
| Unity (Linux) | `~/.config/unity3d/7th Beat Games/A Dance of Fire and Ice/Player.log` |
| Celestine | `celestine/Logs/latest.log` in the game folder |
| Other mod loaders | **Open log** on the **Installed** tab opens the current mod loader's log. |

To open a folder whose path starts with `~` on macOS:

1. In Finder, open the **Go** menu and choose **Go to Folder**.
2. Paste the path without the file name, for example `~/Library/Logs/7th Beat Games/A Dance of Fire and Ice/`,
   and press `Return`.
   Finder shows the folder that contains `Player.log`.

## Send a problem report

A **problem report** sends your description of the problem, the logs and the details of your setup to the
developers of Celestine Client. Use it when a problem remains after the fixes on this page.

### Example: Send a problem report

1. Click **Report** at the top right of the window.
   The **Report a problem** window opens.
2. Click **What went wrong?** and describe the problem: what you did, what you expected, and what happened.
3. If you want a reply, type your Discord name in **Discord name (optional, for a reply)**.
4. To see what will be sent, open the sections under **What will be sent**: **System details**, and one
   section per log with its number of lines.
5. Click **Send**.
   The window says **Report sent. Your report ID is**, followed by the ID.
6. Click **Copy** to copy the ID, and keep it. Mention it when you talk to the developers about the problem.

If sending fails, the window says why, for example **Could not reach the report server. Check your internet
connection.**, and offers **Save report as file**. That button saves the report on your computer and shows
**Show in folder**, so that you can share the file another way. A report can be at most 5 MB.

### Contents of a report

A report contains:

- your description and, if you entered it, your Discord name;
- the version of Celestine Client, your operating system and your processor type;
- the game version and folder, the mod loader, and the game's Steam launch options;
- the installed mods, including the ones that are off, and any queued changes;
- your 10 most recent changes to mods;
- the recent part of `Player.log` and of the mod loader's log.

Before sending, Celestine Client replaces your home folder with `~`, your user name with `<user>`, and
your Steam IDs with `<steamid>`. The sections under **What will be sent** show the report exactly as it is
sent.

To send a report from a terminal, run `cmm report --note "what went wrong"`.
