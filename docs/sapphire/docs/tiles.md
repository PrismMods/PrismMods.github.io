# Tile menu and picks

## Right-click menu

Right-click a tile for the single-tile menu. It has the game's actions, plus **Copy (select events)** and **Cut (select events)**, which let you choose the event types to take.

Right-click inside a selection of two or more tiles for these actions. Each one is one undo step.

| Action | What it does |
|--------|--------------|
| **Copy**, **Cut** | The game's own copy and cut. |
| **Delete (safe)** | Saves the tiles with their events and decorations, then deletes them. |
| **Add twirls** | Adds a Twirl to every selected tile that has none. |
| **Repeat…** | Places copies after the selection. You set the number of copies, whether events are copied and a turn for each copy. |
| **Duplicate** | Places one copy with events. |
| **Move** | Moves the tiles with a MoveTrack event. Click to drop them. They snap to half tiles. Hold `Alt` for free placement, and press `Esc` to cancel. |
| **Select midspins** | Picks the midspins in the selection. |
| **Beat drops…** | Opens the [beat drops](#beat-drops) window. |

To bring deleted tiles back, right-click the tile they should follow and choose **Restore deleted tiles…**. Sapphire keeps the last 20 safe deletes, also after a restart.

The menu also has the [multitrack](multitrack.md) actions.

## Picks

A selection in the game is always one unbroken range. Picks let you choose any set of tiles: `Alt`-click (`Option` on macOS) a tile to add it, and again to remove it. Picked tiles get a ring.

These act on every picked tile:

- placing events with the digit keys or by right-clicking
- pasting events
- `Alt+Backspace`, which deletes the events
- [bulk edit](events.md#bulk-edit)

Right-click a picked tile for **Create multitrack from picked tiles**, **Beat drops…** and **Clear picks**. A normal click on the level or `Esc` also clears them.

## Flip and rotate

When you flip or rotate several tiles with the game's keys, the positions in their events (MoveTrack, MoveCamera, MoveDecorations and others) turn with them. To stop this, turn off **Flip moves tile-position events too** in `Ctrl+E` → **Features**.

## Hidden midspins

Right-click a midspin, or a selection that has some, and choose **Hide midspin** or **Hide midspins**. They disappear in the editor and in play. Where needed, Sapphire draws a stand-in tile so the track looks unbroken. While you edit, hidden midspins are tinted in the accent colour so you can still select them.

**Show midspins** puts them back.

## Beat drops

Beat drops are notes that fall and land on the hits of the tiles you picked.

1. Pick the tiles, or select a range and use **Select midspins**.
2. Open **Beat drops…** from the right-click menu.
3. Choose a **Mode** and set the values.
4. Press **Lane 1**, or another lane, to put the picks there.

| Mode | What it makes |
|------|---------------|
| **Drops** | One falling tile per note, in up to 8 lanes. |
| **Pseudo rows** | One falling row per pseudo chord. The lit slots show the number of hits. Press **Apply to picked tiles**. |
| **Particles** | Notes from one particle emitter per lane. Use it for charts with many notes. |

**Fall time (beats)** and **Drop speed (tiles/beat)** are two ways to set the same thing. **Judge X** and **Judge Y** set where the notes land. **Hit flash** lights the marker on each hit.

Apply again to change notes you already made. **Remove picks' drops** removes them.
