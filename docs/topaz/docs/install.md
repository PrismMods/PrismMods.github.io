# Install

Topaz works on ADOFAI **3.3** and later. For ADOFAI 2.9.8, use
[Topaz 1.3.6](https://github.com/PrismMods/Topaz/releases/tag/v1.3.6), which opens its menu with `Ctrl+T`.

Topaz needs a **mod loader**, a program that starts mods together with the game. On macOS and Linux,
[Celestine Client](/celestine/docs/) installs one for you. The mod loader decides which file you download:

| Mod loader | File | Steps |
|------------|------|-------|
| Celestine or UnityModManager | `Topaz.zip` | [Install with Celestine or UnityModManager](#install-with-celestine-or-unitymodmanager) |
| MelonLoader | `ML-Topaz.zip` | [Install with MelonLoader](#install-with-melonloader) |

Install only one of the two files.

[Download Topaz](https://github.com/PrismMods/Topaz/releases/latest){ .md-button .md-button--primary }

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
3. Download `Topaz.zip` from the [releases page](https://github.com/PrismMods/Topaz/releases/latest).
4. Open `Topaz.zip`.
   It contains one folder, named `Topaz`.
5. Drag the `Topaz` folder into the `Mods` folder in the game folder.
6. Start the game.
7. Press `Alt+T` (on a Mac, `Option+T`).
   The Topaz hub appears.

## Install with MelonLoader

1. Install MelonLoader, if you do not have it yet.
2. Start the game once, then close it.
   MelonLoader creates a folder named `Mods` in the game folder.
3. Download `ML-Topaz.zip` from the [releases page](https://github.com/PrismMods/Topaz/releases/latest).
4. Open `ML-Topaz.zip`, then open the `Mods` folder inside it.
   It contains a file named `Topaz.dll` and a folder named `TopazFiles`.
5. Drag `Topaz.dll` and `TopazFiles` into the `Mods` folder in the game folder.
6. Start the game.
7. Press `Alt+T` (on a Mac, `Option+T`).
   The Topaz hub appears.

!!! warning "Move the two items, not the `Mods` folder"
    On macOS, moving the `Mods` folder from the zip would replace your own `Mods` folder and delete every mod
    in it.

If Topaz was installed for UnityModManager before, the first start copies its settings and turns that copy off.

To return to UnityModManager, close the game, delete `Topaz.dll` and `TopazFiles` from `Mods`, and
[install `Topaz.zip`](#install-with-celestine-or-unitymodmanager) again. It keeps its earlier settings; changes made
under MelonLoader stay in `UserData/Topaz`.

## Update Topaz

When a new version is available, a message titled **Update available** appears in the top-right corner for five
seconds. Click it to install the update. Topaz downloads the new version and offers to restart the game.

You can also open the **Updates** page of the menu at any time and click **Install**. **Check now** looks for a
new version. Updating keeps your settings, key counts and attempts. If an update fails, see
[Failed Updates](troubleshooting.md#failed-updates).

### Build Channels

**Build channel** on the **Updates** page decides which versions Topaz offers. Until you choose one, Topaz uses
the channel of the version you installed.

| Channel | Versions |
|---------|----------|
| **Stable** | Finished versions only. |
| **Beta** | Stable and beta versions. |
| **Alpha** | Every version. |

After a change to a lower channel, Topaz offers the newest version of that channel, even if it is older than the
version you have.

## Files and Folders

Topaz keeps your settings, profiles, fonts, key counts and log in one folder, called the **Topaz folder** in
these docs. It is inside the game folder:

| Mod loader | Topaz folder |
|------------|--------------|
| Celestine or UnityModManager | `Mods/Topaz` |
| MelonLoader | `UserData/Topaz` |

## Uninstall Topaz

1. Close the game.
2. [Open the game folder](#find-your-game-folder), then open its `Mods` folder.
3. Delete the `Topaz` folder. With MelonLoader, delete `Topaz.dll` and `TopazFiles` instead.

With Celestine or UnityModManager, this also deletes your settings. To keep them, copy the `Topaz` folder to
another place first.

## Additional Notes

- Topaz is unofficial. It is not made by or affiliated with 7th Beat Games.
- Mods and mod loaders can crash the game or make it unstable. If a problem occurs, play without mods or
  reinstall the mod loader.
- **AI use:** AI tools wrote much of the code and documentation of Topaz. People direct, review and test the
  work.
