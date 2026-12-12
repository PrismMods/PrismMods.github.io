# Install

Sapphire works on game version **3.3** and later. It is a UnityModManager mod. It also runs under MelonLoader with the UMMBridge plugin.

[Download Sapphire](https://github.com/PrismMods/Sapphire/releases){ .md-button .md-button--primary }

Every build is a pre-release while Sapphire is in alpha. Take the newest `Sapphire-<version>.zip` from the top of the releases page.

On macOS and Linux, [Celestine Client](https://prismmods.github.io/celestine/) can set up a mod loader for you.

## Find your game folder

In Steam, right-click **A Dance of Fire and Ice** in your Library and choose **Manage → Browse local files**. The window that opens is the game folder. Mods go inside it.

## UnityModManager

1. Set up UnityModManager for A Dance of Fire and Ice.
2. Download the newest `Sapphire-<version>.zip`.
3. In the UnityModManager installer, use **Install mod** and pick the zip. Or open the zip and drag the `Sapphire` folder into the `Mods` folder in your game folder.
4. Start the game and check that **Sapphire** is on in the UnityModManager menu.
5. Open the level editor. The power button in the top-right corner turns Sapphire on and off.

## MelonLoader

1. Get the [UMMBridge](https://github.com/modlist-org/UMMBridge/releases/latest) plugin. Celestine Client installs it together with MelonLoader on macOS and Linux. On Windows, follow [Installing UMMBridge on Windows](#installing-ummbridge-on-windows).
2. Open the zip and drag the `Sapphire` folder into the `UMMMods` folder in your game folder. If there is no `UMMMods` folder, make one.
3. Start the game and open the level editor.

### Installing UMMBridge on Windows

1. Close the game and [open your game folder](#find-your-game-folder). If its `Plugins` folder has `UMMCompat.dll`, delete that file. UMMBridge replaces it, and the two together crash the game.
2. Download [`UMMBridge.zip`](https://github.com/modlist-org/UMMBridge/releases/latest/download/UMMBridge.zip). In your Downloads folder, right-click it and choose **Extract All**.
3. You get two folders, `Plugins` and `__gamename___Data`. Rename `__gamename___Data` to `A Dance of Fire and Ice_Data`.
4. Drag both folders into the game folder. Windows merges them with the ones that are there.

!!! warning "macOS"
    When you copy a folder over another one, macOS **replaces** the whole folder instead of merging it. Copy the files inside it instead.

## Updating

Sapphire checks its GitHub releases once per session and shows a notification when there is a newer build. Click it to download and install the build. A prompt then offers **Restart now** or **Later**. The new version loads after the restart.

Each download is checked against the SHA-256 digest that GitHub publishes for it.

The **Updates** tab in `Alt+E` shows the installed and latest versions and the release notes. It has switches for **Check for updates automatically** and **Include pre-release builds**, and a **Check now** button.

!!! warning "Good to know"
    Mods and mod loaders can crash the game or make it unstable. If you run into problems, try playing without mods, reinstall your mod loader, or contact the mod's developers.

    Sapphire isn't made by or affiliated with 7th Beat Games. **Major AI use:** AI tools wrote much of its code and documentation. People direct, review and test the work.
