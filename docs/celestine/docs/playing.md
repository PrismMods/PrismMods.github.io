# Play the game

The **Home** tab starts *A Dance of Fire and Ice* (ADOFAI) and lists what needs your attention before you
play: mod updates, a newer mod loader, and problems with the installation. Celestine Client opens on this
tab. To return to it from another tab, click **Home**, or click the Celestine Client name at the top left.

## Home tab

The **Home** tab shows the game's name, a line with the game version, the mod loader and the number of
installed mods (for example `ADOFAI 3.4.0 r150 · Celestine · 4 installed`), and the **Play** button. The
line under **Play** says what the game is doing.

Below that, the tab shows one row for each thing that needs your attention, each with a button:

| Row | Button | What the button does |
|---|---|---|
| **No mod loader is installed, so mods will not load** | **Install a loader** | Opens the **Loader** tab. See [Mod loaders](loaders.md). |
| A problem that the installation check found, such as **Steam does not start Celestine, so mods will not load** | **Fix**, or another action | Repairs the problem. See [Installation check](loaders.md#installation-check). |
| **Celestine 1.0.0.1 is available** (with the newest version) | **Update** | Updates the mod loader. Your mods and settings stay as they are. |
| **2 mods reported errors during the last game session** | **Show** | Opens the **Installed** tab, which lists the errors. |
| **Updates are available for 3 mods** | **Update all** | Updates every mod that has a newer version. |
| **Async input is off.** | **Enable** | Turns on the game's asynchronous input. See [Asynchronous input](loaders.md#asynchronous-input). |

When nothing needs your attention, the tab shows only the game and **Play**.

## Start the game

**Play** starts the game through Steam, the same way as the **Play** button in Steam. Changes that are
waiting for the game to close are applied first.

### Example: Start the game with your mods

1. Open Steam, if it is not open.
2. In Celestine Client, click **Home**.
   The line under the game's name shows your mod loader, for example **Celestine**, and the number of
   installed mods.
3. Click **Play**.
   The button changes to **Starting…**, and the line under it says **Starting ADOFAI through Steam.**
4. Wait for the game to open.
   The button changes to **Playing**, and the line under it says **ADOFAI is running.** The bottom of the
   window says **The game is running**, next to a **Quit game** button.
5. When you are done, close the game as usual, or click **Quit game** in Celestine Client.
   **Play** becomes available again.

If the game does not open, the line under **Play** says **The game has not started yet. Check the Steam
window, then try again.** Steam may be showing a message that needs your answer.

## Start the game without Steam

When Steam is not open, **Play** asks **Steam is not open. How should ADOFAI be started?** and offers two
buttons:

- **Open with Steam** opens Steam and starts the game through it.
- **Continue without Steam** starts the game directly.

Without Steam, the game has no Workshop browsing or downloads, no achievements and no cloud saves. Only
Celestine loads mods when the game starts without Steam. With any other mod loader, the message adds that
the mod loader cannot find its mods that way, so none load. With Celestine on game version 3.4.0 or later,
the Workshop levels that Steam has already downloaded stay playable. See
[Play without Steam](celestine.md#play-without-steam).

### Example: Play offline with Celestine

1. Quit Steam.
2. In Celestine Client, click **Home**, then click **Play**.
   A message asks **Steam is not open. How should ADOFAI be started?**
3. Click **Continue without Steam**.
   The line under **Play** says **Starting ADOFAI without Steam.** The game opens with your mods loaded.

## Change mods while the game runs

While the game is open, most changes to mods cannot take effect at once, because the game has the mod
files open. Celestine Client therefore **queues** such a change: it keeps the change in a list and applies
it when the game closes.

- The **Installed** tab lists the queued changes under **Waiting for ADOFAI to close**, with their number.
- The bottom of the window says **The game is running · changes will be applied when it closes**.
- When the game closes while Celestine Client is open, Celestine Client applies the queued changes by
  itself.
- **Play** applies any queued changes before it starts the game, and says **Applying 1 queued change
  first.**

With Celestine or Unity Mod Manager as the mod loader, a mod that supports it is turned on or off in the
running game at once, without waiting in the list. Other changes to that mod, such as an update, still
wait for the game to close.

### Example: Update a mod while you play

1. While the game runs, open the **Installed** tab of your instance.
2. Click **Update** next to a mod.
   The change appears under **Waiting for ADOFAI to close · 1**. The bottom of the window says **The game
   is running · changes will be applied when it closes**.
3. To apply the change now, click **Apply changes now** at the bottom of the window.
   A message warns that ADOFAI will close, that your changes will be applied, and that the game will
   restart.
4. Click **Apply changes now** in the message.
   The game closes, the mod is updated, and the game starts again.

If you prefer to finish playing first, skip steps 3 and 4. The update is applied when you close the game.

## Quit a game that does not close

**Quit game** at the bottom of the window asks the game to close. If the game stays open, a message says
**ADOFAI is still open. It may be waiting for a level to be saved; check the game window.**

1. Look at the game window. If it asks whether to save a level, answer it.
2. If the game still does not close, click **Force quit** in the message.
   A warning says that ADOFAI will close immediately, and that unsaved work, such as a level in the
   editor, will be lost.
3. Click **Force quit** to confirm.

## Game window options

Two settings on the **Settings** tab change what happens when the game opens:

- **Bring the game to the front when it opens** puts the game window in front once it has started after
  **Play**.
- **Hide Celestine Client while the game is open** hides the Celestine Client window while you play. It
  comes back when the game closes.

Both are off by default. See [Settings](settings.md).
