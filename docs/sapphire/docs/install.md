# Install

This page explains how to install Sapphire and how to keep it up to date. Sapphire works on game version
**3.3** and later. It is a UnityModManager mod, and it also runs under MelonLoader with the UMMBridge plugin.
Choose the section for your mod loader and your operating system, and follow only that section.

[Download Sapphire](https://github.com/PrismMods/Sapphire/releases){ .md-button .md-button--primary }

Every build is a pre-release while Sapphire is in alpha. On the releases page, download the file named
`Sapphire-<version>.zip` from the newest release at the top.

## Find your game folder

Every installation method below asks you to open the game folder. To open it:

1. Open Steam and go to your **Library**.
2. Right-click **A Dance of Fire and Ice** in the list of games.
3. Choose **Manage**, then **Browse local files**.

A file window opens. This window shows the game folder, and mods go inside it.

## Install with UnityModManager on Windows

1. Install UnityModManager for A Dance of Fire and Ice, if it is not installed yet. Open the UnityModManager
   installer, choose **A Dance of Fire and Ice** in its list of games, and press **Install**.
2. Download the newest `Sapphire-<version>.zip`.
3. In the UnityModManager installer, open the **Mods** tab, press **Install mod**, and choose the zip file.
   Sapphire now appears in the list of mods.
4. Start the game. In the UnityModManager menu (`Ctrl+F10` opens it if it is closed), check that **Sapphire**
   is turned on.
5. Open the level editor. A power button appears in the top-right corner. It turns Sapphire on and off.

If you prefer to copy the files yourself, open the zip, and drag the `Sapphire` folder into the `Mods` folder
inside your [game folder](#find-your-game-folder).

## Install with MelonLoader

Under MelonLoader, Sapphire needs the [UMMBridge](https://github.com/modlist-org/UMMBridge/releases/latest)
plugin, which lets MelonLoader load UnityModManager mods.

### Install on macOS and Linux

1. Install MelonLoader and UMMBridge with [Celestine Client](https://prismmods.github.io/celestine/), which
   sets up both for you.
2. Open your [game folder](#find-your-game-folder). It now contains a `UMMMods` folder. If it does not, create
   a folder with that name.
3. Open the Sapphire zip, and copy the `Sapphire` folder into `UMMMods`.
4. Start the game and open the level editor. The power button appears in the top-right corner.

!!! warning "macOS"
    When you copy a folder onto a folder of the same name, macOS **replaces** the whole folder instead of
    merging the two. When you update a folder that already exists, copy the files inside it instead of the
    folder itself.

### Install on Windows

1. Install MelonLoader for A Dance of Fire and Ice.
2. Install UMMBridge, as described in [Install UMMBridge on Windows](#install-ummbridge-on-windows) below.
3. Open your [game folder](#find-your-game-folder). If it has no `UMMMods` folder, create a folder with that
   name.
4. Open the Sapphire zip, and drag the `Sapphire` folder into `UMMMods`.
5. Start the game and open the level editor. The power button appears in the top-right corner.

### Install UMMBridge on Windows

1. Close the game, and open your [game folder](#find-your-game-folder).
2. Open the `Plugins` folder. If it contains a file named `UMMCompat.dll`, delete that file. UMMBridge replaces
   it, and the two together crash the game.
3. Download [`UMMBridge.zip`](https://github.com/modlist-org/UMMBridge/releases/latest/download/UMMBridge.zip).
4. Open your Downloads folder, right-click `UMMBridge.zip`, and choose **Extract All**. A new folder opens
   with two folders inside it: `Plugins` and `__gamename___Data`.
5. Rename `__gamename___Data` to `A Dance of Fire and Ice_Data`.
6. Drag both folders into the game folder. Windows merges them with the folders of the same name that are
   already there.

## Update Sapphire

Sapphire checks its GitHub releases once per session. When a newer build exists, a notification appears in
the corner of the screen.

1. Click the notification. Sapphire downloads and installs the new build.
2. A prompt offers **Restart now** or **Later**. Choose **Restart now** to restart the game at once.

The new version loads after the restart. Each download is checked against the SHA-256 digest that GitHub
publishes for it, so a damaged or altered file is not installed.

The **Updates** tab of the settings (`Alt+E`) shows the installed and the latest version, and the release
notes. It has switches for **Check for updates automatically** and **Include pre-release builds**, and a
**Check now** button.

!!! warning "Good to know"
    Mods and mod loaders can crash the game or make it unstable. If you run into problems, try playing without
    mods, reinstall your mod loader, or contact the mod's developers.

    Sapphire is not made by, or affiliated with, 7th Beat Games. **Major AI use:** AI tools wrote much of its
    code and documentation. People direct, review and test the work.
