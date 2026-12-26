# Install

Sapphire works on ADOFAI **3.3** and later. For ADOFAI 2.9.8, use
[Sapphire 1.0.0-a11](https://github.com/PrismMods/Sapphire/releases/tag/v1.0.0-a11), whose settings open with
`Ctrl+E`.

Sapphire needs a **mod loader**, a program that starts mods together with the game. On macOS and Linux,
[Celestine Client](/celestine/docs/) installs one for you. The mod loader decides which file you download:

| Mod loader | File | Steps |
|------------|------|-------|
| Celestine or UnityModManager | `Sapphire-<version>.zip` | [Install with Celestine or UnityModManager](#install-with-celestine-or-unitymodmanager) |
| MelonLoader | `ML-Sapphire-<version>.zip` | [Install with MelonLoader](#install-with-melonloader) |

Install only one of the two files.

[Download Sapphire](https://github.com/PrismMods/Sapphire/releases){ .md-button .md-button--primary }

On the releases page, take the file from the newest release at the top.

## Find Your Game Folder

The **game folder** holds *A Dance of Fire and Ice*. Every mod goes inside it.

1. Open Steam and go to your **Library**.
2. Right-click **A Dance of Fire and Ice**.
3. Choose **Manage**, then **Browse local files**.
   The game folder opens: in File Explorer on Windows, in Finder on macOS, or in your file manager on Linux.

Keep this window open. The next steps move files into it.

## Install with Celestine or UnityModManager

1. Install the mod loader, if you do not have it yet.
   The game folder contains a folder named `Mods`.
2. Close the game.
3. Download `Sapphire-<version>.zip` from the [releases page](https://github.com/PrismMods/Sapphire/releases).
4. Open the zip file.
   It contains one folder, named `Sapphire`.
5. Drag the `Sapphire` folder into the `Mods` folder in the game folder.
6. Start the game and open the level editor.
   A power button appears in the top-right corner. It turns Sapphire on and off.

## Install with MelonLoader

1. Install MelonLoader, if you do not have it yet.
2. Start the game once, then close it.
   MelonLoader creates a folder named `Mods` in the game folder.
3. Download `ML-Sapphire-<version>.zip` from the [releases page](https://github.com/PrismMods/Sapphire/releases).
4. Open the zip file, then open the `Mods` folder inside it.
   It contains a file named `Sapphire.dll` and a folder named `SapphireFiles`.
5. Drag `Sapphire.dll` and `SapphireFiles` into the `Mods` folder in the game folder.
6. Start the game and open the level editor.
   A power button appears in the top-right corner. It turns Sapphire on and off.

!!! warning "Move the two items, not the `Mods` folder"
    On macOS, moving the `Mods` folder from the zip would replace your own `Mods` folder and delete every mod
    in it.

If Sapphire was installed for UnityModManager before, the first start copies its settings and turns off the copy
in `UMMMods`.

## Update Sapphire

When a new version is available, a message titled **Update available** appears in the corner of the screen.

1. Click the message.
   Sapphire downloads and installs the new version.
2. Click **Restart now**, or **Later** to restart yourself.

The **Updates** page of the [settings](interface.md#settings-menu) has **Check now**, **Install**, and two
switches, both on by default: **Check for updates automatically** and **Include pre-release builds**. Every
version is a pre-release while Sapphire is in alpha.

## Files and Folders

Your settings, backups and the log, `SapphireLog.txt`, are in one folder, called the **Sapphire folder** in these
docs. It is inside the game folder:

| Mod loader | Sapphire folder |
|------------|-----------------|
| Celestine or UnityModManager | `Mods/Sapphire` |
| MelonLoader | `UserData/Sapphire` |

## Uninstall Sapphire

1. Close the game.
2. [Open the game folder](#find-your-game-folder), then open its `Mods` folder.
3. Delete the `Sapphire` folder. With MelonLoader, delete `Sapphire.dll` and `SapphireFiles` instead.

With Celestine or UnityModManager, this also deletes your settings and backups. To keep them, copy the `Sapphire`
folder to another place first.

## Additional Notes

- Sapphire is unofficial. It is not made by or affiliated with 7th Beat Games.
- Mods and mod loaders can crash the game or make it unstable. If a problem occurs, play without mods or
  reinstall the mod loader.
- **AI use:** AI tools wrote much of the code and documentation of Sapphire. People direct, review and test the
  work.
