# Quick Chart and Angle Pad

Quick chart mode gives the most used events their own keys and opens the angle pad, which places a run of tiles
from typed angles. Press `Shift+K`, or click the last tool on the toolbar. The timeline is hidden while the mode
is on.

## Quick Chart Keys

The keys do not work while you type in a field.

| Key | Action |
|-----|--------|
| `I` | Add or remove a **Twirl** on the selected tiles |
| `O` | **Set speed**: a BPM or a multiplier |
| `[` / `]` | Halve / double the tile's SetSpeed (without one, change the event category) |
| `Shift+P` | **Pause**: a number of beats |
| `Shift+L` | **Tile location**: X and Y (PositionTrack) |
| `Shift+R` | **Move tile**: beats, X and Y (MoveTrack) |
| `Shift+O` | **Hold**: a duration; replaces an existing Hold |
| `Shift+I` | [Hold with Extra Hits](#hold-with-extra-hits) |
| `U` | Edit an event on the tile: `Enter` applies, `Esc` closes |
| `Shift+G` | Open another angle pad |

## Hold with Extra Hits

`Shift+I` divides a hold into a chain of Hold tiles, one new key press for each extra hit. **Hold** is the total
length, **First hit** is where the hits begin, and **Every** is the gap between them. **Lane** `1` also draws the
hits on a [multitrack](multitrack.md) beside the hold.

## Angle Pad

![The Angle pad with a line of angles](assets/angle-pad.webp)

1. **?**: opens the help of the pad.
2. The line of angles.
3. **Place**: adds the run.
4. **Add to Shape Library**: saves the run as a shape.

Type the angles and press `Enter` or **Place** to add the run after the selected tile. With several pads open,
`Enter` waits for a digit that chooses the pad.

While you type, up to 200 tiles are previewed. The [Hz tool](hz-tool.md) preview takes their place while it is
open.

### Angle Syntax

Angles are relative and separated by spaces: `180` goes straight on, `90` is a quarter turn.

| Input | Result |
|----------|---------|
| `180-30`, `360/8`, `2*45` | The result of the calculation |
| `30t 180` | A Twirl on the tile marked `t` |
| `90m 180` | A midspin after the tile marked `m` |
| `(30t 150 180)*4` | The group four times; groups can be nested |

### Angle Pad Controls

- The **repeat count** places the whole line that many times.
- The **swirl** button flips the Twirl of the first tile, in the first repetition only.
- **Add to Shape Library** saves the run in **From Angle Pad** in the [shape library](shape-library.md). Runs
  with midspins cannot be saved.
- The bin clears the text, `+` duplicates the pad, `−` folds it, and `×` closes it.

## Angle Pad as Angle Input

The game's angle field becomes a one-line angle pad, also outside quick chart mode. **Angle pad as angle input**
(**Features** page, on by default) turns this off. **Fixed-size angle input** keeps the field one size when you
zoom.
