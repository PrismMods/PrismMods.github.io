# Play the Game

The **Home** tab starts *A Dance of Fire and Ice* (ADOFAI) and lists what needs your attention before you
play. Celestine Client opens on this tab.

## Home Tab

![The Home tab of Celestine Client, with six numbered parts](assets/client-home.webp)

1. The tabs of the window.
2. **Report** sends a problem report.
3. **4 installed** opens the list of installed mods.
4. **Play** starts the game.
5. A notice, with the button that acts on it.
6. The time when the mod list was last loaded.

Below the game version, mod loader and mod count, **Play** starts the game. Below that, one row appears for
each thing that needs your attention:

| Row | Button | Purpose |
|---|---|---|
| **No mod loader is installed, so mods will not load** | **Set up mods** | Opens the **Loader** tab. |
| A problem that stops the game or mods, such as **Steam does not start Celestine, so mods will not load** | **Fix**, or another action | Repairs the problem. See [Installation Check](loaders.md#installation-check). |
| **The installation check found 2 other problems** | **Show** | Opens the **Loader** tab. |
| **Celestine 1.0.1.1 is available** (with the newest version) | **Update** | Updates the mod loader. Your mods and settings stay. |
| **2 mods reported errors during the last game session** | **Show** | Opens the **Installed** tab. |
| **Updates are available for 3 mods** | **Update all** | Updates every mod that has a newer version. |
| **Async input is off.**, or **macOS blocked async input at the last launch.** | **Enable** or **Fix** | See [Asynchronous Input](loaders.md#asynchronous-input). |

## Start the Game

**Play** starts the game through Steam. Changes that are waiting for the game to close are applied first.

1. Open Steam, if it is not open.
2. In Celestine Client, click **Home**, then click **Play**.
   The button changes to **Starting…**, and then to **Playing** when the game is open.

If the line under **Play** says **The game has not started yet. Check the Steam window, then try again.**,
Steam may be showing a message that needs your answer.

## Start the Game Without Steam

When Steam is not open, **Play** asks **Steam is not open. How should ADOFAI be started?**

- **Open with Steam** opens Steam and starts the game through it.
- **Continue without Steam** starts the game directly.

Without Steam, the game has no Workshop browsing or downloads, no achievements and no cloud saves. Only
Celestine loads mods then. See [Play Without Steam](celestine.md#play-without-steam).

## Change Mods While the Game Runs

While the game is open, it has the mod files open. Celestine Client therefore **queues** most changes to
mods, and applies them when the game closes, or before the next **Play**. The **Installed** tab lists them
under **Waiting for ADOFAI to close**. With Celestine or Unity Mod Manager, a mod that supports it is turned
on or off in the running game at once.

A bar at the top of the window says **The game is running**. To apply queued changes at once:

1. Click **Apply changes now** in that bar.
   A message warns that ADOFAI will close, your changes will be applied, and the game will restart.
2. Click **Apply changes now** in the message.

## Unresponsive Game

**Quit game** in the bar at the top asks **Quit ADOFAI now?**; click **Quit game** to confirm. If the game
stays open, a message says that it may be waiting for a level to be saved.

1. Look at the game window. If it asks whether to save a level, answer it.
2. If the game still does not close, click **Force quit** in the message.
   A warning says that unsaved work, such as a level in the editor, will be lost.
3. Click **Force quit** to confirm.
