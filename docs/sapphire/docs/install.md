# Install

Sapphire is a UnityModManager mod. It also runs under MelonLoader with the UMMCompat plugin.

[Download Sapphire](https://github.com/PrismMods/Sapphire/releases){ .md-button .md-button--primary }

Every build is a pre-release while Sapphire is in alpha. Take the newest `Sapphire-<version>.zip` from the top of the releases page.

On macOS and Linux, [Celestine Client](https://prismmods.github.io/celestine/) can set up a mod loader for you.

## UnityModManager

1. Set up UnityModManager for A Dance of Fire and Ice.
2. Download the newest `Sapphire-<version>.zip`.
3. In the UnityModManager installer, use **Install mod** and pick the zip. Or extract the `Sapphire` folder into `…/A Dance of Fire and Ice/Mods/` yourself.
4. Start the game and check that **Sapphire** is on in the UnityModManager menu.
5. Open the level editor. The power button in the top-right corner turns Sapphire on and off.

## MelonLoader

1. Install the UMMCompat plugin.
2. Extract the zip so that the `Sapphire` folder is in `…/A Dance of Fire and Ice/UMMMods/`.
3. Start the game and open the level editor.

!!! warning "macOS"
    When you copy a folder over another one, macOS **replaces** the whole folder instead of merging it. Copy the files inside it instead.

## Updating

Sapphire checks its GitHub releases once per session and shows a notification when there is a newer build. Click it to download and install the build. A prompt then offers **Restart now** or **Later**. The new version loads after the restart.

Each download is checked against the SHA-256 digest that GitHub publishes for it.

The **Updates** tab in `Ctrl+E` shows the installed and latest versions and the release notes. It has switches for **Check for updates automatically** and **Include pre-release builds**, and a **Check now** button.

!!! warning "Good to know"
    Mods and mod loaders can crash the game or make it unstable. After the game updates, uninstall your mod loader. Install it again once your mods support the new version.

    Sapphire isn't made by or affiliated with 7th Beat Games. **Major AI use:** AI tools wrote much of its code and documentation. People direct, review and test the work.
