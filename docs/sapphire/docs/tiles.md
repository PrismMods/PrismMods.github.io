# Tile Menu and Picks

## Tile Right-Click Menu

A right-click on one tile gives the game's actions, plus **Copy (select events)** and **Cut (select events)**,
which choose the event types to take.

A right-click inside a selection of two or more tiles gives these actions:

| Action | Purpose |
|--------|--------------|
| **Copy**, **Cut**, **Paste**, **Delete** | Each asks what to take: **Tiles and events**, **Tiles only** or **Events only** |
| **Add twirls** | Adds a Twirl to every selected tile that has none |
| **Pseudos…** | Applies the [pseudo tool](toolbar.md#pseudo) to the selection |
| **Repeat…** | Places copies after the selection: **Times**, **Copy events**, **Rotate each copy by (°)** |
| **Duplicate** | Places one copy, with events, after the selection |
| **Move** | Moves the tiles with a MoveTrack event. Click to drop (snaps to half tiles; `Alt` for free placement) |
| **Select midspins** | Picks the midspins |
| **Beat drops…** | Opens [beat drops](#beat-drops) |

- **Delete → Tiles only** keeps the events at the same tile numbers.
- **Delete → Tiles and events** saves what it deletes. To bring it back, right-click the tile it should follow
  and choose **Restore deleted tiles…**. The last 20 deletes are kept.

## Picks

Picks are any set of tiles, not only one unbroken range. `Alt`-click (`Option` on a Mac) a tile to add or remove
it; each picked tile gets a ring.

Placing events, pasting events, `Alt+Backspace` and [bulk edit](events.md#bulk-edit) act on every pick.
Right-click a picked tile for **Create multitrack from picked tiles**, **Beat drops…** and **Clear picks**. A
normal click or `Esc` also clears the picks.

## Flip and Rotate Tiles

Flipping or rotating several tiles also turns the positions in their events (MoveTrack, MoveCamera and others).
**Flip moves tile-position events too** (**Features** page, on by default) turns this off.

## Hidden Midspins

Right-click a midspin and choose **Hide midspin** (**Hide midspins** for a selection). It disappears in the
editor and in play, and the track still looks unbroken. While you edit, hidden midspins are tinted.
**Show midspin** brings it back.

## Beat Drops

Beat drops are notes that fall onto the hits of chosen tiles.

1. Pick the tiles, or select a range and choose **Select midspins**.
2. Right-click a picked tile, and choose **Beat drops…**.
3. Choose a **Mode** and set its values.
4. Press a lane button, such as **Lane 1**.

| Mode | Result |
|------|---------------|
| **Drops** | One falling tile per note, in up to 8 lanes |
| **Pseudo rows** | One falling row per pseudo chord; press **Apply to picked tiles** |
| **Particles** | One particle emitter per lane, for charts with many notes |

**Fall time (beats)** and **Drop speed (tiles/beat)** set the same thing. **Judge X** and **Judge Y** set where
notes land, and **Hit flash** lights the marker on each hit. Apply again to change notes; **Remove picks' drops**
removes them.
