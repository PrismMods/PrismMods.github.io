# Celestine Client

Celestine Client is a mod manager for *A Dance of Fire and Ice* (ADOFAI) on macOS and Linux. It installs a
mod loader, finds and installs mods, keeps them up to date, and starts the game. Celestine is the mod loader
that the same team makes for ADOFAI, and Celestine Client installs it for you.

[Install Celestine Client](install.md){ .md-button .md-button--primary }

!!! note "Celestine Client 3.0.0.0"
    These pages describe Celestine Client 3.0.0.0. Until that version is published, the download page
    offers version 2.1.2, which was called **Installer** and lacks some of the features described here.

## Mod loaders and mods

A **mod** is an add-on that changes or extends the game. A **mod loader** is a program that starts mods
together with the game. Mods do nothing without a mod loader, and each mod is made for one or more mod
loaders.

Celestine Client installs one of these mod loaders into the game folder:

| Mod loader | Mods it loads |
|---|---|
| **Celestine** | UnityModManager mods, MelonLoader mods and Celestine mods, all from the `Mods` folder |
| **MelonLoader** | MelonLoader mods, and UnityModManager mods from the `UMMMods` folder |
| **Unity Mod Manager** (UMM) | UnityModManager mods |
| **NeoUMM** | UnityModManager, MelonLoader and BepInEx mods, all from the `Mods` folder |

Celestine is the recommended mod loader on macOS and Linux for game version 3. You can switch to another
mod loader later; Celestine Client moves your mods to the folder that the new mod loader reads. See
[Mod loaders](loaders.md) and [Celestine loader](celestine.md).

## Window layout

Celestine Client has three tabs at the top of its window, and a **Report** button on the right:

| Tab | What it is for |
|---|---|
| **Home** | Starts the game, and lists mod updates and problems that need your attention. |
| **Instances** | Lists your copies of the game. You open an instance to manage its mod loader and mods. |
| **Settings** | Changes the language and the look of Celestine Client. |

An **instance** is one copy of the game with its own mod loader and mods. Every player has at least one:
the game that Steam installed. On macOS, you can add older game versions as further instances.

To manage the mods of an instance, open **Instances** and click **Edit** on that instance. The top of the
window then shows the tabs of that instance:

| Tab | What it is for |
|---|---|
| **Loader** | Installs, checks, switches and removes the mod loader. |
| **Installed** | Turns mods on and off, updates them, removes them, and undoes recent changes. |
| **Browse** | Finds and installs new mods. |
| **Profiles** | (macOS) Saves and switches sets of mods for the same instance. |

The **Instances** button with an arrow, at the top left, returns to the main tabs.

## Example: Install a loader and a mod

1. Open Celestine Client.
   The **Home** tab shows *A Dance of Fire and Ice* and a **Play** button. If no mod loader is installed,
   a row says **No mod loader is installed, so mods will not load**.
2. Click **Install a loader** in that row.
   The **Loader** tab opens and lists the mod loaders. One of them is marked **recommended**.
3. Click **Install** next to the recommended mod loader.
   A list of the steps that Celestine Client is going to take appears.
4. Click **Confirm**.
   The progress of the installation appears. When it ends, the panel says **Finished**.
5. Click **Done**, then click **Browse**.
   The list of mods appears.
6. Click **Install** next to a mod, then click **Install** on the card that opens.
   The mod's row now says **Installed**.
7. Click **Instances** at the top left, then click **Home**, and click **Play**.
   The game starts with the mod loaded.

## Platforms and requirements

| Platform | Requirements |
|---|---|
| macOS | macOS 12 or later, on Apple Silicon or Intel. ADOFAI installed through Steam in Steam's default library folder. |
| Linux | A 64-bit (x64) PC with GTK 3 and WebKitGTK 4.1, version 2.40 or later. ADOFAI installed through Steam. |
| Windows | No build is available yet. Windows support is in progress. |

Celestine Client has been tested mainly on a Mac. On Linux, it has had a first round of testing on Arch
Linux. It works with game versions 2 and 3. Its window is in English and Korean.

## Pages in these docs

| Page | What it covers |
|---|---|
| [Install](install.md) | Installing, updating and removing Celestine Client. |
| [Play the game](playing.md) | The **Home** tab, starting the game with or without Steam, and changes while the game runs. |
| [Find and install mods](browse.md) | The **Browse** tab, mod cards, versions and game-version checks. |
| [Manage installed mods](installed.md) | Turning mods on and off, updates, removal, several mods at once, and undo. |
| [Mod loaders](loaders.md) | Installing and switching mod loaders, the installation check, and Celestine settings. |
| [Instances and profiles](instances.md) | Older game versions, Steam branches and profiles. |
| [Settings](settings.md) | Language, theme, app icon and animations. |
| [Command line](cli.md) | The `cmm` command and the terminal menu. |
| [Celestine loader](celestine.md) | The Celestine mod loader and its in-game menu. |
| [Troubleshooting](troubleshooting.md) | Fixes for common problems, and sending a problem report. |
| [Release notes](whats-new.md) | The changes in Celestine Client 3.0.0.0 and Celestine 1.0.0.0. |

## Additional notes

- Mods and mod loaders can crash the game or make it unstable. After a game update, uninstall the mod
  loader, and reinstall it once your mods support the new version. If you run into problems, try playing
  without mods, reinstall the mod loader, or contact the mod's developers.
- Celestine Client and Celestine are unofficial. They are not made by or affiliated with 7th Beat Games.
- **Major AI use:** AI tools wrote much of the code, text and graphics of Celestine Client and Celestine.
  People direct, review and test the work.
