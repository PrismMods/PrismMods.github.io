# Tile menu and picks

This page describes the actions Sapphire adds to the right-click menu of tiles, *picks* (a way to choose
tiles that are not next to each other), hidden midspins, and beat drops.

## Tile right-click menu

Right-click a tile to open the single-tile menu. It has the game's own actions, and also
**Copy (select events)** and **Cut (select events)**, which let you choose which event types to take.

Right-click inside a selection of two or more tiles for the following actions. Each action is one undo step.

| Action | What it does |
|--------|--------------|
| **Copy**, **Cut** | The game's own copy and cut. |
| **Delete (safe)** | Saves the tiles with their events and decorations, then deletes them. |
| **Add twirls** | Adds a Twirl to every selected tile that has none. |
| **Repeat…** | Places copies after the selection. You set the number of copies, whether events are copied, and a rotation for each copy. |
| **Duplicate** | Places one copy, with its events, after the selection. |
| **Move** | Moves the tiles with a MoveTrack event. Click to drop them; they snap to half tiles. Hold `Alt` to place them freely, and press `Esc` to cancel. |
| **Select midspins** | Picks the midspins in the selection. |
| **Beat drops…** | Opens the [beat drops](#beat-drops) window. |

To bring deleted tiles back, right-click the tile they should follow and choose **Restore deleted tiles…**.
Sapphire keeps the last 20 safe deletes, also after a restart.

The menu also has the [multitrack](multitrack.md) actions.

### Example: Repeat a pattern four times

1. Select the tiles of the pattern: click the first tile, then hold `Shift` and click the last tile.
2. Right-click inside the selection, and choose **Repeat…**. A dialog titled **Repeat N tiles** opens, where N
   is the number of selected tiles.
3. Set **Times** to `4`. Turn on **Copy events** if the copies should also have the pattern's events.
4. Leave **Rotate each copy by (°)** at `0` to repeat the pattern in the same direction.
5. Press **Apply**. Four copies of the pattern appear after the selection.

Press `Ctrl+Z` once to remove all four copies.

## Picks

A selection in the game is always one unbroken range of tiles. Picks let you choose any set of tiles instead:
`Alt`-click a tile to add it to the picks, and `Alt`-click it again to remove it. On a Mac, use `Option`
instead of `Alt`. Each picked tile gets a ring.

The following actions apply to every picked tile:

- placing events with the digit keys or by right-clicking
- pasting events
- `Alt+Backspace`, which deletes the events
- [bulk edit](events.md#bulk-edit)

Right-click a picked tile for **Create multitrack from picked tiles**, **Beat drops…** and **Clear picks**. A
normal click on the level, or `Esc`, also clears the picks.

### Example: Add the same event to three separate tiles

1. Hold `Alt` and click three tiles in different parts of the level. Each one gets a ring.
2. Open the **Events** tab in the left sidebar, and press the digit of the event you want, for example a
   Twirl. The palette switches to that event.
3. Press the same digit again. The event is added to all three picked tiles at once.
4. Press `Esc` to clear the picks.

## Flip and rotate tiles

When you flip or rotate several tiles with the game's keys, the positions stored in their events (MoveTrack,
MoveCamera, MoveDecorations and others) turn with them. To stop this, turn off
**Flip moves tile-position events too** in the settings (`Alt+E` → **Features**).

## Hidden midspins

Right-click a midspin, or a selection that contains midspins, and choose **Hide midspin** or
**Hide midspins**. They disappear, both in the editor and in play. Where needed, Sapphire draws a stand-in
tile so that the track still looks unbroken. While you edit, hidden midspins are tinted in the accent colour,
so that you can still select them.

**Show midspins** brings them back.

## Beat drops

Beat drops are notes that fall and land on the hits of the tiles you picked.

1. Pick the tiles, or select a range and choose **Select midspins**.
2. Right-click a picked tile, and choose **Beat drops…**. The beat drops window opens.
3. Choose a **Mode**, and set its values.
4. Press **Lane 1**, or another lane, to put the picked tiles in that lane. The notes appear above the picked
   tiles and fall onto them during play.

| Mode | What it makes |
|------|---------------|
| **Drops** | One falling tile per note, in up to 8 lanes. |
| **Pseudo rows** | One falling row per pseudo chord. The lit slots show the number of hits. Press **Apply to picked tiles**. |
| **Particles** | Notes from one particle emitter per lane. Use it for charts with many notes. |

**Fall time (beats)** and **Drop speed (tiles/beat)** are two ways to set the same thing. **Judge X** and
**Judge Y** set where the notes land. **Hit flash** lights the marker on each hit.

Apply again to change notes you already made. **Remove picks' drops** removes them.
