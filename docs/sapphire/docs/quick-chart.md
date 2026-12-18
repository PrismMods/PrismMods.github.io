# Quick chart and angle pad

Quick chart mode gives each of the most used events its own key, so that you can chart without opening
menus. The angle pad, which comes with it, places a whole run of tiles from a line of angles that you type.

Turn quick chart mode on with `Shift+K`, or with the last tool on the toolbar. The timeline slides away while
the mode is on.

## Quick chart keys

The keys work in the editor, but not while you type in a field. You can change them in the settings (`Alt+E`
→ **Keybinds**). Hover over the toolbar button to see the current keys.

| Key | Action |
|-----|--------|
| `I` | Add or remove a **Twirl** on the selected tiles. |
| `O` | **Set speed**: asks for a BPM or a multiplier. |
| `[` / `]` | **Halve / double** the SetSpeed of the tile. On a tile without one, these keys change the event category instead. |
| `Shift+P` | **Pause**: asks for a number of beats. |
| `Shift+L` | **Tile location**: asks for X and Y, and adds a PositionTrack event. |
| `Shift+R` | **Move tile**: asks for beats, X and Y, and adds a MoveTrack event for this tile. |
| `Shift+O` | **Hold**: asks for a duration. If the tile already has a Hold, it is replaced. |
| `Shift+I` | **Hold + extra hits**: see [below](#hold-with-extra-hits). |
| `U` | **Edit** an event on the tile. With several events, choose one with `1`–`9` or a click. `Enter` applies, `Esc` closes, and `Tab` moves between fields. |
| `Shift+G` | Open another **angle pad**. |

### Example: Double the speed from one tile on

1. With quick chart mode on, click the tile where the faster section begins.
2. Press `O`. The **Set speed** prompt opens.
3. Choose **Multiplier**, type `2`, and press `Enter` (or click **Place**). A SetSpeed event with a multiplier of
   2 is added to the tile, and the tiles after it play twice as fast.
4. To return to the original speed later in the chart, select the first tile of the slower section, press `O`
   again, choose **Multiplier** and type `0.5`.

If the tile already has a SetSpeed, `[` and `]` halve or double it directly, without the prompt.

## Hold with extra hits

`Shift+I` places a hold that is divided into a chain of Hold tiles, in which each extra hit is a new key press.
**Hold** is the total length, **First hit** is where the extra hits begin, and **Every** is the gap between
them. Set **Lane** to 1 to also draw the hits as a [multitrack](multitrack.md) beside the hold.

## Angle pad

The angle pad places a run of tiles from a line of angles. One pad opens at the bottom centre of the screen
when you turn quick chart mode on. Type the angles, and press `Enter` or **Place** to add the run after the
selected tile. When several pads are open, `Enter` waits for a digit that chooses the pad.

### Angle syntax

Angles are relative and separated by spaces: `180` continues straight on, and `90` makes a quarter turn.

| You type | You get |
|----------|---------|
| `180-30`, `360/8`, `2*45` | The result of the calculation |
| `30t 30t 180` | A Twirl on each tile marked `t` |
| `90m 180` | A midspin after the tile marked `m` |
| `(30t 150 180)*4` | The group four times. Groups can be nested. |

### Example: Place a zigzag with Twirls

1. Turn on quick chart mode with `Shift+K`, and select the tile after which the run should start.
2. Click in the angle pad and type `(90t 90)*4`. While you type, the run is drawn half transparent after the
   selected tile: eight tiles that each make a quarter turn, with a Twirl on every second tile.
3. Press `Enter`. The eight tiles are added to the level as one undo step.

To place the same line again, change **Repeat** before you press `Enter`; the whole line is then placed that
many times.

### Run preview

The run is drawn half transparent after the selected tile while you type, up to 200 tiles. While the
[Hz tool](hz-tool.md) is open, its preview is shown instead.

### Angle pad buttons

- **Repeat** places the whole line that many times.
- The **swirl** button flips the Twirl of the first tile, in the first repetition only. Use it when the path
  already turns the right way. Your text does not change.
- **Add to Shape Library** saves the run in the **From Angle Pad** category of the
  [shape library](shape-library.md). Runs with midspins cannot be saved.
- The bin clears the text, `+` duplicates the pad, `−` folds it, `?` opens its help, and `×` closes it.

## Angle pad as angle input

The game's own angle field also becomes a one-line angle pad, also outside quick chart mode. It previews the
run, and `Enter` places it after the selected tile.

This is on by default. Turn off **Angle pad as angle input** in the settings (`Alt+E` → **Features**) to get
the game's own field back. **Fixed-size angle input** keeps the field the same size when you zoom the level.
