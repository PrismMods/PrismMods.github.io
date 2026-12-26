# Celestine Loader

Celestine is a mod loader for *A Dance of Fire and Ice* (ADOFAI), made by PrismMods. It loads Unity Mod
Manager (UMM), MelonLoader and Celestine mods side by side, and has its own in-game menu. It runs on macOS 12
or later, natively on Apple silicon and on Intel, and on 64-bit Linux.

## Install Celestine

[Install it with Celestine Client](loaders.md#install-a-mod-loader), which also keeps it up to date.

### Install from a Terminal

1. Uninstall any other mod loader, and quit the game.
2. Open a terminal (on macOS, **Applications → Utilities → Terminal**), paste this command, and press
   `Return`:

    ```sh
    curl -fsSL https://github.com/PrismMods/Celestine/releases/latest/download/install.sh | bash
    ```

    The command installs Celestine into the game folder and shows the launch options for Steam.

3. In Steam, right-click **A Dance of Fire and Ice** and choose **Properties**.
4. On the **General** page, paste the launch options into **Launch Options**.
5. Close the window, and start the game from Steam.
   The Celestine loading screen appears.

If the game is not in Steam's default folder, add `-s -- "<game folder>"` after `bash`.

## Mods Folder

Celestine loads every mod from the `Mods` folder in the game folder:

| Kind of mod | Contents in `Mods` |
|---|---|
| UMM mod | A folder that contains an `Info.json` file. |
| Celestine mod | A folder that contains a `mod.json` file. |
| MelonLoader mod | A `.dll` file directly in `Mods`. |

Each mod loads after the mods it requires.

## Loading Screen

While the game starts, a loading screen shows the progress. Press `Tab` to show or hide the list of mods and
their results. When a mod fails to load or is skipped, the list opens by itself and the screen waits three
seconds; press any key to continue at once. The [Celestine settings](loaders.md#celestine-settings) control
this screen.

## In-Game Menu

Press `Ctrl+F10` to open or close the menu. On a Mac, that is `Control+F10`, not `Command+F10`.

![Celestine's menu on the Overview page, with three Prism mods and one mod that failed to load](assets/celestine-menu.webp)

1. **Overview**: the versions of Celestine and the game, and the number of mods that loaded.
2. **Prism**: the Prism mods.
3. **Needs attention**: the mods with a problem, and the reason.
4. **Open Mods folder**: opens the `Mods` folder.
5. **Open log**: opens the log of Celestine.
6. **Menu key**: the key that opens the menu.

The list on the left holds the mods, except Prism mods, which appear under **Prism** on the **Overview**
page. There, click a crystal to open a mod's own menu, or its name to turn it on or off. Drag the window by
its top bar, and resize it from its bottom-right corner. The menu keeps its size and opens in the center of
the screen at each start.

### Mod Status Colors

| Dot | Meaning |
|---|---|
| Green | The mod loaded. |
| Yellow | The mod was skipped, or reported an error. |
| Red | The mod failed to load, or does not work with Celestine. |
| Gray ring | The mod is off. |
| Blue | Celestine Client has a newer version of the mod. |

### Menu Settings

The **Settings** part of the **Overview** page:

| Setting | Purpose | Default |
|---|---|---|
| **Menu key** | Click the button, then press the new keys. `Escape` cancels. | `Ctrl+F10` |
| **Menu size** | Size of the menu, 60% to 160%. Click **Apply** after you move the slider. | 100% |
| **Language** | **Game language**, English, Korean or Simplified Chinese. | **Game language** |

### Turn Mods On and Off in the Game

Click the power button at the top right of a mod's page. A mod that supports it changes at once. Otherwise,
a bar above the mod list says **1 change needs a restart**; click **Restart** to restart the game. In the
level editor, the menu asks first, because unsaved changes to a level are lost.

Mods that depend on each other switch together, and the page says which, for example **Also turns off: …**.
A mod's **Reload** button, when present, loads its updated files without a restart.

### Problem Notices

When Celestine finds a problem with a mod, a notice on the screen explains it and suggests what to do, with
the buttons **Turn off**, **Ignore** and **Don't ask again**. The mod's page lists the same problems.

## Safe Start

If the game closes while a mod is starting, Celestine turns that mod off at the next start. The notice offers
**Turn back on** and **Keep off**.

## Changes from Celestine Client

Celestine Client can turn supported mods on and off
[while the game runs](playing.md#change-mods-while-the-game-runs). The menu also shows the mod updates and
version warnings that Celestine Client found.

## Play Without Steam

Celestine can start the game without Steam. On game version 3.4.0 and later, downloaded Workshop levels stay
available. Downloading, updating and unsubscribing require Steam.

Click **Play** in Celestine Client and choose
[**Continue without Steam**](playing.md#start-the-game-without-steam), or open the game folder and:

- On macOS, double-click **Play without Steam**. A Terminal window opens briefly and closes.
- On Linux, run `Play without Steam.sh`.

Opening the game's own program starts it without Celestine.

On macOS, async input needs a separate permission without Steam: allow **ADanceOfFireAndIce** under **System
Settings → Privacy & Security → Input Monitoring**, then restart the game.

## Remove Celestine

[Uninstall it in Celestine Client](loaders.md#reinstall-update-or-uninstall). Your mods and their settings
stay in `Mods`. To remove it by hand:

1. In Steam, right-click **A Dance of Fire and Ice**, choose **Properties**, and clear **Launch Options**.
2. In Steam, right-click the game and choose **Manage → Browse local files**.
3. On macOS, delete the `celestine` folder, `run.sh`, `libdoorstop.dylib` and `Play without Steam.command`.
   On Linux, delete the `celestine` folder, `run.sh`, `libdoorstop.so` and `Play without Steam.sh`.

## Known Limitations

- **AWC Submission Helper** does not work with Celestine, because it accepts only the official Unity Mod
  Manager. Celestine does not start it.
- On macOS, game versions 1.16.0 r88 and 2.9.8 r136 have experimental support. Use a separate
  [instance](instances.md) for them.
