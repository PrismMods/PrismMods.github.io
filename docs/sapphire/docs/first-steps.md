# First steps

This page introduces the parts of Sapphire you use in every session, and ends with a short exercise that
builds and tests a few tiles. Install Sapphire first (see [Install](install.md)), then open the level editor.

## Power button, settings and manual

- **The power button**, in the top-right corner, turns all of Sapphire off and on. When it is off, you have
  the game's own editor.
- **The settings**, opened with `Alt+E` (`Option+E` on a Mac), have four tabs: **Features**, **Keybinds**,
  **Updates** and **Misc**. A row with a `?` badge shows an explanation when you hover over it.
- **The `?` button**, beside the name of the active tool, opens the manual inside the editor.

## Toolbar tools

The [toolbar](toolbar.md) runs along the top of the screen. Hover over a tool to see its name and key, and
click it to turn the tool on.

## Place events

The **Events** tab in the left sidebar holds the event palette. Select a tile and press a digit to switch to
an event; press the same digit again to add that event to the tile. The **Event settings** tab on the right
lists the events on the selected tile. See [Events](events.md).

## Chart with quick chart mode

Press `Shift+K` to turn on [quick chart mode](quick-chart.md). In this mode, Twirls, speed changes, pauses and
holds each have one key, and the angle pad places a whole run of tiles from a line of angles.

## View the song on the timeline

The [event timeline](timeline.md) along the bottom of the screen shows every event at its time in the song,
with the song's waveform below. The **Audio** button beside the song offset in the level settings opens the
[Audio window](audio.md), which can suggest a BPM and an offset.

## Key hints

The text in the bottom-right corner lists the keys you can use at the moment. A key leaves the list once you
have used it three times in a session. The **Keybinds** tab of the settings has the full list, and so does
[Keybindings](keybindings.md).

## Test your level

Press `Alt+M`, or click the pencil chip above the right end of the timeline, to switch between charting (Edit
mode) and playtesting (Play mode). See [Edit and Play mode](playback.md).

## Example: Chart and test four tiles

This exercise uses the angle pad to place a square of four tiles, adds a Twirl, and plays the result.

1. Open the level editor with a new, empty level, and click the first tile to select it.
2. Press `Shift+K`. Quick chart mode turns on, the timeline slides away, and an angle pad opens at the bottom
   centre of the screen.
3. Click in the angle pad, type `90 90 90 90`, and press `Enter`. Four tiles appear after the selected tile.
   Each tile turns a quarter turn, so together they close a square.
4. Click the second of the new tiles to select it, and press `I`. A Twirl is added to that tile. From this
   tile on, the planets rotate in the opposite direction.
5. Press `Shift+K` again to leave quick chart mode. The timeline returns.
6. Press `Alt+M` to switch to Play mode, then press `Space` to start a playtest. The planets travel around the
   square and reverse their rotation at the Twirl.
7. Press `Alt+M` again to return to Edit mode.

To undo any step, press `Ctrl+Z`.
