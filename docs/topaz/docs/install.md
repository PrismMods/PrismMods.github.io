# Install

Topaz works on game version **3.3** and later. On 2.9.8, use [Topaz 1.3.6](https://github.com/PrismMods/Topaz/releases/tag/v1.3.6). It runs on UnityModManager, or on MelonLoader with the UMMBridge plugin.

[Download Topaz](https://github.com/PrismMods/Topaz/releases/latest){ .md-button .md-button--primary }

On macOS and Linux, [Celestine Client](https://prismmods.github.io/celestine/) can set up a mod loader for you.

## Find your game folder

In Steam, right-click **A Dance of Fire and Ice** in your Library and choose **Manage → Browse local files**. The window that opens is the game folder. Mods go inside it.

## UnityModManager

1. Set up UnityModManager for A Dance of Fire and Ice.
2. Download `Topaz.zip` from the releases page.
3. Open the zip and drag the `Topaz` folder into the `Mods` folder in your game folder.
4. Start the game and turn on **Topaz** in the UMM menu.
5. Press `Alt+T` to open the settings (`Option+T` on a Mac). Versions up to 1.3.6 use `Ctrl+T`.

## MelonLoader

1. Get the [UMMBridge](https://github.com/modlist-org/UMMBridge/releases/latest) plugin. Celestine Client installs it together with MelonLoader on macOS and Linux. On Windows, follow [Installing UMMBridge on Windows](#installing-ummbridge-on-windows).
2. Download `Topaz.zip`, open it and drag the `Topaz` folder into the `UMMMods` folder in your game folder. If there is no `UMMMods` folder, make one.
3. Start the game and open the settings with the same keys as above.

### Installing UMMBridge on Windows

1. Close the game and [open your game folder](#find-your-game-folder). If its `Plugins` folder has `UMMCompat.dll`, delete that file. UMMBridge replaces it, and the two together crash the game.
2. Download [`UMMBridge.zip`](https://github.com/modlist-org/UMMBridge/releases/latest/download/UMMBridge.zip). In your Downloads folder, right-click it and choose **Extract All**.
3. You get two folders, `Plugins` and `__gamename___Data`. Rename `__gamename___Data` to `A Dance of Fire and Ice_Data`.
4. Drag both folders into the game folder. Windows merges them with the ones that are there.

!!! warning "Keep one copy"
    UnityModManager loads Topaz from `Mods/Topaz`, and MelonLoader loads it from `UMMMods/Topaz`. If both exist, Topaz asks which loader you use and offers to delete the other copy. Your settings, key counts and attempts are kept. See [Two copies installed](troubleshooting.md#two-copies-installed).

!!! warning "macOS"
    If you extract a folder over one with the same name, macOS **replaces** the whole folder. Move the files in by hand instead.

## Updating

When a new version is out, Topaz shows a popup:

- **Update now (requires restart)** downloads and installs it. Topaz then asks whether to restart now or later.
- **Manual update** opens the releases page.
- **Later** closes the popup.

Your settings, key counts and attempts are kept.

To choose between stable, beta and alpha versions, open **Misc → Updates** and set **Build channel**.

To update by hand, download the latest `Topaz.zip` and extract it over your copy, the same way you installed it.

## Good to know

- Mods and mod loaders can crash the game or make it unstable. If you run into problems, try playing without mods, reinstall your mod loader, or contact the mod's developers.
- Topaz is unofficial. It is not made by or affiliated with 7th Beat Games.
- **Major AI use:** AI tools wrote much of its code and documentation. People direct, review and test the work.
