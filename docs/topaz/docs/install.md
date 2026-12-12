# Install

Topaz works on game versions **2.9.8**, **3.3** and **3.4**. It runs on UnityModManager, or on MelonLoader with the UMMCompat plugin.

[Download Topaz](https://github.com/PrismMods/Topaz/releases/latest){ .md-button .md-button--primary }

On macOS and Linux, [Celestine Client](https://prismmods.github.io/celestine/) can set up a mod loader for you.

## UnityModManager

1. Set up UnityModManager for A Dance of Fire and Ice.
2. Download `Topaz.zip` from the releases page.
3. Extract it into `…/A Dance of Fire and Ice/Mods/`.
4. Start the game and turn on **Topaz** in the UMM menu.
5. Press `Ctrl+T` to open the settings. Versions after 1.3.6 use `Alt+T` (`Option+T` on a Mac).

## MelonLoader

1. Install the UMMCompat plugin.
2. Download `Topaz.zip` and extract it into `…/A Dance of Fire and Ice/UMMMods/`.
3. Start the game and open the settings with the same keys as above.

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

- Mods and mod loaders can crash the game or make it unstable. After a game update, uninstall your mod loader. Install it again once your mods support the new version.
- Topaz is unofficial. It is not made by or affiliated with 7th Beat Games.
- **Major AI use:** AI tools wrote much of its code and documentation. People direct, review and test the work.
