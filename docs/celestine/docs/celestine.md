# Celestine loader

Celestine is a mod loader for *A Dance of Fire and Ice* (ADOFAI), made by PrismMods. It loads Unity Mod
Manager (UMM) mods, MelonLoader mods and Celestine mods side by side, from the game's `Mods` folder, and
has its own in-game menu. These pages describe Celestine 1.0.0.0, for macOS 12 or later (Apple Silicon and
Intel) and 64-bit Linux. On Apple Silicon, the game runs natively with Celestine.

## Install Celestine

The simplest way to install Celestine is through Celestine Client: open the **Loader** tab of your
instance, and click **Install** next to **Celestine**, or **Switch** and then **Choose** next to
**Celestine** if another mod loader is installed. See [Mod loaders](loaders.md). Celestine Client also
keeps Celestine up to date.

### Install from a terminal

1. Uninstall any other mod loader, and quit the game.
2. Open a terminal (on macOS, **Applications → Utilities → Terminal**), paste this command, and press
   `Return`:

    ```sh
    curl -fsSL https://github.com/PrismMods/Celestine/releases/latest/download/install.sh | bash
    ```

    The command installs Celestine into the game folder and shows the launch options for Steam.

3. In Steam, right-click **A Dance of Fire and Ice** and choose **Properties**.
4. On the **General** page, paste the launch options that the command showed into **Launch Options**.
5. Close the window, and start the game from Steam.
   The Celestine loading screen appears while the game starts.

If the game is not in Steam's default folder, add the game folder at the end of the command, after
`bash -s --`, in quotation marks.

## Mods folder

Celestine loads every mod from the `Mods` folder in the game folder. The folder can hold three kinds of
mods:

| Kind of mod | What it looks like in `Mods` |
|---|---|
| UMM mod | A folder that contains an `Info.json` file. |
| Celestine mod | A folder that contains a `mod.json` file. |
| MelonLoader mod | A `.dll` file directly in `Mods`. |

Each mod loads after the mods it requires. Mods built on the JALib library, such as JipperResourcePack,
work with Celestine. To open the folder, click **Open Mods folder** in the in-game menu, or **Open mod
folder** on the **Installed** tab of Celestine Client.

## Loading screen

While the game starts, Celestine shows a loading screen with a progress bar and the step it is on, such
as **Loading mods**, and how many mods are loaded. Press `Tab` to show or hide the list of every mod and
its result.

When a mod fails to load or is skipped, the list opens by itself, and the screen waits three seconds
before the game continues. Press any key to continue at once.

The **Loading screen** and **Always show detailed loading bar** switches on the **Loader** tab of Celestine
Client turn the loading screen off, or keep the list open. See
[Celestine settings](loaders.md#celestine-settings).

## In-game menu

The in-game menu lists every mod and its settings in one window. Press `Ctrl+F10` to open or close it. On
a Mac, that is `Control+F10`, not `Command+F10`. The menu follows the game's language, in English, Korean
or Simplified Chinese.

The list on the left holds the mods; the page on the right shows the selected mod's settings. Drag the
window by its top bar to move it, and drag its bottom-right corner to resize it. The menu opens in the
centre of the screen each time the game starts, and keeps the size you gave it.

### Mod status colours

A dot next to each mod in the list shows its state:

| Dot | Meaning |
|---|---|
| Green | The mod loaded. |
| Yellow | The mod needs your attention: it was skipped, or it reported an error. |
| Red | The mod failed to load, or does not work with Celestine. |
| Grey ring | The mod is off. |
| Blue | A newer version of the mod is available in Celestine Client. |

### Overview page

The **Overview** page opens first. It shows the versions of the game and of Celestine, and counts such as
**12 loaded** and **1 off**. Below them, **Needs attention** lists the mods with a problem, with the first
line of the reason. **Open Mods folder** and **Open log** open the `Mods` folder and Celestine's log.

The **Settings** part of the **Overview** page has three settings:

| Setting | What it does |
|---|---|
| **Menu key** | The key that opens the menu. Click the button, then press the new key with any modifier keys, such as `Ctrl`. `Escape` cancels. |
| **Menu size** | The size of the menu, as a percentage. Move the slider, then click **Apply**. |
| **Language** | **Game language**, or English, Korean or Simplified Chinese. |

### Turn mods on and off in the game

The power button at the top right of a mod's page turns the mod on or off. When the mod supports it, the
change takes effect at once. Otherwise, it takes effect at the next start: a bar above the mod list then
says **1 change needs a restart**, next to a **Restart** button that restarts the game. Restarting asks
first, because unsaved changes to a level are lost.

Mods that depend on each other switch together. Turning on a mod also turns on the mods it requires, and
turning off a mod also turns off the mods that require it. The page says so before you click, for example
**Also turns off: …**.

Some mods can **reload**: they load their updated files without a restart. Such a mod's page has a
**Reload** button.

### Example: Turn a mod off during play

1. Press `Ctrl+F10` (on a Mac, `Control+F10`).
   The menu opens on the **Overview** page.
2. Click the mod in the list on the left.
   The mod's page opens, with its version and its power button at the top right.
3. Click the power button.
   The button turns grey, and the mod's dot in the list becomes a grey ring. If the mod cannot turn off
   while the game runs, a bar above the mod list says **1 change needs a restart**.
4. If a restart is needed, click **Restart**, and confirm.
   The game restarts without that mod.
5. Press `Ctrl+F10` again to close the menu.

### Problem notices

When Celestine finds a problem with a mod, it shows a notice on the screen that explains the problem and
suggests what to do, for example **Made for a different game version**, **Missing something it needs: …**,
or two mods that change the same game code. The notice has the buttons **Turn off**, **Ignore** and
**Don't ask again**. The mod's page in the menu lists the same problems.

## Safe start

If the game closes while a mod is starting, Celestine turns that mod off at the next start, so that the
game can start again. A notice then says, for example, **Topaz was turned off because the game closed while
it was starting**, with two buttons:

- **Turn back on** turns the mod on again.
- **Keep off** leaves it off, so that you can update or remove it first.

## Mod changes from Celestine Client

While the game runs, Celestine Client can turn mods on and off in the running game, for mods that support
it. The in-game menu shows the change at once. Other changes, such as installing or updating a mod, wait
until the game closes. See [Change mods while the game runs](playing.md#change-mods-while-the-game-runs).

Celestine Client also tells Celestine which mods have updates or do not fit your game version. The menu
shows this with the blue dot and with messages such as **Update 1.2.0 available in Celestine Client**.

## Play without Steam

Celestine can start the game without Steam. On game version 3.4.0 and later, the Workshop levels that Steam
has already downloaded stay available. Downloading new levels, updating levels and unsubscribing require
Steam.

To start the game without Steam, use **Play** in Celestine Client and choose **Continue without Steam**
(see [Start the game without Steam](playing.md#start-the-game-without-steam)), or open the game folder and:

- On macOS, double-click **Play without Steam**. A Terminal window opens briefly and closes once the game
  has started.
- On Linux, run `Play without Steam.sh`.

Opening the game's own program directly starts it without Celestine.

On macOS, asynchronous input needs a separate permission when the game starts without Steam: allow
**ADanceOfFireAndIce** under **System Settings → Privacy & Security → Input Monitoring**, even if it already
works through Steam, then restart the game.

## Celestine log

Celestine records what it did at each start in `celestine/Logs/latest.log` in the game folder. **Open
log** on the **Overview** page opens it. Include this file when you report a problem.

## Remove Celestine

In Celestine Client, open the **Loader** tab and click **Uninstall**. Your mods and their settings stay in
the `Mods` folder.

To remove Celestine by hand:

1. In Steam, right-click **A Dance of Fire and Ice**, choose **Properties**, and clear **Launch Options**.
2. Open the game folder: in Steam, right-click the game and choose **Manage → Browse local files**.
3. Delete the `celestine` folder and the files `run.sh` and `libdoorstop.dylib`, and
   `Play without Steam.command`. On Linux, the last two files are `libdoorstop.so` and
   `Play without Steam.sh`.

## Known limitations

- **AWC Submission Helper** does not work with Celestine, because it accepts only the official Unity Mod
  Manager. Celestine does not start it.
- On macOS, game versions 1.16.0 r88 and 2.9.8 r136 have experimental support. Use a separate instance for
  them; see [Instances and profiles](instances.md). Mods that need newer game features may fail to load.
- No Windows version is available yet.
