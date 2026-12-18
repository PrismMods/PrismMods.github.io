# Install

This page explains how to install Topaz, how to update it, and where its files go. Topaz works on game
version **3.3** and later. On game version 2.9.8, use
[Topaz 1.3.6](https://github.com/PrismMods/Topaz/releases/tag/v1.3.6).

[Download Topaz](https://github.com/PrismMods/Topaz/releases/latest){ .md-button .md-button--primary }

Topaz needs a **mod loader**, a program that starts mods together with the game. Topaz runs on either of
two mod loaders:

- **UnityModManager** (UMM).
- **MelonLoader**, together with the **UMMBridge** plugin, which lets MelonLoader start UMM mods such as
  Topaz.

Install only one of them. On macOS and Linux, [Celestine Client](https://prismmods.github.io/celestine/)
can set up a mod loader for you.

## Find your game folder

The **game folder** is the folder that holds *A Dance of Fire and Ice*. Every mod goes inside it.

1. Open Steam and go to your **Library**.
2. Right-click **A Dance of Fire and Ice**.
3. Choose **Manage**, then **Browse local files**.
   A window opens: File Explorer on Windows, Finder on macOS, or your file manager on Linux. This
   window shows the game folder.

Keep this window open: the steps below move files into it.

## Install with UnityModManager

Follow these steps if you use UnityModManager.

1. Install UnityModManager for ADOFAI, following UnityModManager's own instructions.
   Your game folder now has a folder named `Mods`.
2. Download `Topaz.zip` from the [releases page](https://github.com/PrismMods/Topaz/releases/latest).
3. Open `Topaz.zip`.
   You see one folder, named `Topaz`.
4. Drag the `Topaz` folder into the `Mods` folder in your game folder.
5. Start the game.
6. In the UnityModManager window, check that **Topaz** is in the list and turned on.
7. Press `Alt+T` (on a Mac, `Option+T`).
   The Topaz hub appears. Topaz is installed.

## Install with MelonLoader

Follow these steps if you use MelonLoader.

1. Install the [UMMBridge](https://github.com/modlist-org/UMMBridge/releases/latest) plugin.
    - On macOS and Linux, Celestine Client installs UMMBridge together with MelonLoader.
    - On Windows, follow [Install UMMBridge on Windows](#install-ummbridge-on-windows) below.
2. Download `Topaz.zip` from the [releases page](https://github.com/PrismMods/Topaz/releases/latest).
3. Open `Topaz.zip`.
   You see one folder, named `Topaz`.
4. In your game folder, open the `UMMMods` folder. If there is no `UMMMods` folder, create a new folder
   with that exact name.
5. Drag the `Topaz` folder into the `UMMMods` folder.
6. Start the game and press `Alt+T` (on a Mac, `Option+T`).
   The Topaz hub appears. Topaz is installed.

### Install UMMBridge on Windows

These steps are for Windows only.

1. Close the game.
2. [Open your game folder](#find-your-game-folder), then open its `Plugins` folder.
3. If the `Plugins` folder contains a file named `UMMCompat.dll`, delete that file.
   UMMBridge replaces `UMMCompat.dll`, and the game crashes when both are present.
4. Download [`UMMBridge.zip`](https://github.com/modlist-org/UMMBridge/releases/latest/download/UMMBridge.zip).
5. Open your **Downloads** folder, right-click `UMMBridge.zip` and choose **Extract All**, then
   **Extract**.
   A new folder opens. It contains two folders: `Plugins` and `__gamename___Data`.
6. Right-click `__gamename___Data`, choose **Rename**, and type `A Dance of Fire and Ice_Data`.
7. Select both folders and drag them into your game folder.
   Windows asks whether to merge the folders with the ones that are already there. Accept, so that the
   files are added to the existing folders.

!!! warning "Keep one copy"
    UnityModManager loads Topaz from `Mods/Topaz`, and MelonLoader loads it from `UMMMods/Topaz`. If
    both folders exist, Topaz asks which mod loader you use and offers to delete the other copy. Your
    settings, key counts and attempts are kept. See
    [Two copies installed](troubleshooting.md#topaz-is-installed-twice).

!!! warning "Extracting on macOS"
    On macOS, extracting a folder over a folder with the same name **replaces** the whole folder,
    including the files you added to it. Move the new files into the existing folder by hand instead.

## Update Topaz

When a new version is available, Topaz shows a popup titled **Topaz — update available** with three
buttons:

- **Update now (requires restart)** downloads and installs the new version. Topaz then asks whether to
  restart the game now or later.
- **Manual update** opens the releases page, so that you can download the new version yourself.
- **Later** closes the popup.

Updating keeps your settings, key counts and attempts.

### Choose a build channel

The **build channel** decides which versions Topaz offers: **Stable**, **Beta** or **Alpha**. Until you
choose one, Topaz uses the channel of the version you installed.

1. Press `Alt+T` (on a Mac, `Option+T`), then click **Settings**.
2. In the list on the left, click **Misc**, then click the **Misc** tab.
3. In the **Updates** section, choose **Stable**, **Beta** or **Alpha** next to **Build channel**.
   Topaz checks for updates on the new channel at once.

**Alpha** and **Beta** include every version of the channels below them. If you change to a lower
channel, Topaz offers the newest version on that channel, even if it is older than the version you have.

### Update by hand

Download the latest `Topaz.zip` and move its `Topaz` folder over your copy, the same way you installed
it. On macOS, read the warning above first.

## Additional notes

- Mods and mod loaders can crash the game or make it unstable. If you run into problems, try playing
  without mods, reinstall your mod loader, or contact the mod's developers.
- Topaz is unofficial. It is not made by or affiliated with 7th Beat Games.
- **Major AI use:** AI tools wrote much of the code and documentation of Topaz. People direct, review
  and test the work.
