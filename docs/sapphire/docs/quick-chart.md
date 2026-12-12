# Quick chart and angle pad

Quick chart mode gives the most used events one key each. Turn it on with `Shift+K` or the last tool on the toolbar. The timeline slides away while it is on.

The keys work in the editor, and not while you type in a field. You can change them in `Ctrl+E` → **Keybinds**. Hover the toolbar button to see the current ones.

| Key | Action |
|-----|--------|
| `I` | Add or remove a **Twirl** on the selected tiles. |
| `O` | **Set speed**: asks for a BPM or a multiplier. |
| `[` / `]` | **Halve / double** the tile's SetSpeed. On a tile without one, they change the event category. |
| `Shift+P` | **Pause**: asks for beats. |
| `Shift+L` | **Tile location**: asks for X and Y, and adds a PositionTrack event. |
| `Shift+R` | **Move tile**: asks for beats, X and Y, and adds a MoveTrack event for this tile. |
| `Shift+O` | **Hold**: asks for a duration. If the tile has a Hold, it is replaced. |
| `Shift+I` | **Hold + extra hits**: see below. |
| `U` | **Edit** an event on the tile. With several events, pick one with `1`–`9` or a click. `Enter` applies, `Esc` closes, `Tab` moves between fields. |
| `Shift+G` | Open another **angle pad**. |

## Hold with extra hits

`Shift+I` places a hold that is cut into a chain of Hold tiles, where each extra hit is a new press. **Hold** is the length, **First hit** is where the extra hits start and **Every** is the gap between them. Set **Lane** to 1 to also draw the hits as a [multitrack](multitrack.md) beside the hold.

## Angle pad

The angle pad places a run of tiles from a line of angles. One opens at the bottom centre when you turn the mode on. Type the angles and press `Enter` or **Place** to add the run after the selected tile. With several pads open, `Enter` waits for a digit that picks one.

### Syntax

Angles are relative and separated by spaces: `180` goes straight on and `90` is a quarter turn.

| You type | You get |
|----------|---------|
| `180-30`, `360/8`, `2*45` | The result of the calculation |
| `30t 30t 180` | A Twirl on each tile marked `t` |
| `90m 180` | A midspin after the tile marked `m` |
| `(30t 150 180)*4` | The group four times. Groups can be nested. |

### Preview

The run is drawn half transparent after the selected tile while you type, up to 200 tiles. While the [Hz tool](hz-tool.md) is open, its preview is shown instead.

### Buttons

- **Repeat** places the whole line that many times.
- The **swirl** button flips the Twirl of the first tile, in the first repeat only. Use it when the path already turns the right way. Your text doesn't change.
- **Add to Shape Library** saves the run in the **From Angle Pad** category of the [shape library](shape-library.md). Runs with midspins can't be saved.
- The bin clears the text, `+` duplicates the pad, `−` folds it, `?` opens its help and `×` closes it.

## Angle pad as angle input

The game's own angle field also becomes a one-line angle pad, outside quick chart mode too. It previews the run, and `Enter` places it after the selected tile.

It is on by default. Turn off **Angle pad as angle input** in `Ctrl+E` → **Features** to get the game's field back. **Fixed-size angle input** keeps it the same size when you zoom the level.
