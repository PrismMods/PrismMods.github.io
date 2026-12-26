# Overlay

The **overlay** is the text and graphics that Topaz draws over a level: your stats, the timing scale, the
judgement counts, the timing graph, the combo counter and the attempt counts. Its settings are on the
**Overlay** page, and the switch at the top of each tab shows or hides the whole overlay.

![A level with the Topaz overlay](assets/overlay.webp)

1. [Stats](#stats) on the left side.
2. [Combo Display](#combo-display).
3. [Stats](#stats) on the right side.
4. The [key viewer](key-viewer.md), which has its own page.
5. [Timing Scale](#timing-scale-and-judgements).
6. [Judgements](#timing-scale-and-judgements): the number of hits of each judgement.

To move an element, use the [position editor](game-ui.md#edit-positions).

## Stats

The **Stats** tab lists every stat.

| Stat | Displayed value | Side | Default |
|------|---------------|------|---------|
| **Progress** | How far you are through the level. | left | on |
| **Accuracy** | Your accuracy, in percent. | left | off |
| **X-Accuracy** | Your X-accuracy, in percent. | left | on |
| **X-Score** | The game's X-Score. Not available on ADOFAI 3.3. | left | off |
| **Timing Error** | How early or late you hit, in milliseconds. | left | off |
| **BPM** | The BPM of the level. | right | on |
| **Tile BPM** | The BPM of the current tile. | right | on |
| **KPS** | Keys per second: the tile BPM divided by 60. | right | on |
| **Song Duration** | The time played and the length of the song. | left | off |
| **Level Duration** | The time played and the length of the level. | left | off |
| **Best %** | Your furthest progress in a run that started from 0%. | left | on |
| **Progress Bar** | A thin bar that fills as you play. | top edge | on |

### Stat Settings

The arrow next to a stat opens its settings:

- **Label** is the text in front of the value. Clear the field to return to the built-in label.
- **Position** is the side of the screen, **Left** or **Right**.
- **Color** is a **gradient**, a range of colors that follows the value. **Solid** replaces it with one color, and
  **Perfect color** is the color at 100%. **X-Accuracy**, **Tile BPM** and **KPS** share the gradient of another
  stat until you turn off **Use colors from Accuracy**, **Use colors from BPM** or **Use colors from Tile BPM**.
- **Label color** is the color of the label.

Some stats differ. **X-Score** and the two durations have one **Value color** instead of a gradient. The value of
**Timing Error** takes the color of the judgement. **Best %** can move next to the attempt counts with **Show in
attempts block**. **Progress Bar** has a **Height** from 1 to 24 px.

The **Text** section applies to every stat: **Separator text** (default ` | `), **Stats font**, **Label weight**
and **Value weight**. See [Fonts](fonts.md).

## Timing

### Timing Scale and Judgements

The **Timing Scale** and the **Judgements** counts are at the bottom center of the screen, and are on by default.
Both have a **Y offset**, which is their height, and a **Size**. **Gap** is the space between two judgement counts.

### Timing Graph

The **Timing Graph** shows how many of your hits in this attempt were early or late, and by how much. It is off by
default.

| Setting | Purpose | Range | Default |
|---------|--------------|-------|---------|
| **Horizontal position**, **Vertical position** | The place of the graph, in percent of the screen. | 0 to 100% | |
| **Width** | | 120 to 1200 | 360 |
| **Height** | | 30 to 400 | 80 |
| **Rotation** | | 0 to 360° | 0° |
| **Buckets** | The number of columns. | 4 to 240 | 60 |
| **Background** | Draws a dark box behind the graph. | | on |
| **Suggest an offset** | Offers to correct your offset. See [Suggested Offset](#suggested-offset). | | on |

With **Separate results position** on, the graph moves to a second place when you clear a level. The settings below
the switch are that place, its scale and rotation, and **Move time**, the length of the movement in seconds.

### Suggested Offset

While the timing graph is on, Topaz measures whether your hits run early or late. After a death, once an attempt has at
least 50 hits and they are off by more than 0.5 ms, it shows this window:

![The suggested offset window: Your hits are 12 ms late, with the buttons Ignore and Fix offset](assets/offset.webp){ width="366" }

**Ignore** closes the window until you open another level. **Fix offset** asks where to apply the correction:

![The second step of the window, with the buttons All levels and This level only](assets/offset-target.webp){ width="366" }

- **All levels (game setting)** changes the offset in the game's own settings.
- **This level only** saves the correction for this level, and applies it from the next attempt. **Reset this level's
  offset** in the settings of the timing graph removes it.

Drag the title of the window to move it.

### Combo Display

The **Combo Display** counts your Perfect hits in a row, above the center of the screen. Any other judgement
resets it. It is on by default.

| Section | Settings |
|---------|----------|
| **Main** | **Font**, **Y offset** and **Size** of the whole counter. **Count autoplay tiles** also counts the tiles that autoplay hits. **Only XPerfect counts** ignores other Perfect hits, on game versions that split Perfect. **Gradient max** is the combo at which the color reaches the end of its gradient (default 1000). |
| **Label** | **Text** (default `Perfect Combo`), **Y offset**, **Size** and shadow. |
| **Count** | **Size** and shadow of the number. |
| **Pulse animation** | How far the label lifts, how much the number grows and how long it takes (default 0.2 s) on each Perfect hit. |
| **Color** | The gradient of the counter. |

## Attempt Counts

The **Level Info** tab shows how many attempts you have made on the level. The counts are kept between sessions, and
both are off by default.

- **Show attempts** counts every attempt, restarts from a checkpoint included.
- **Show full attempts** counts only the attempts that start from 0%.

The other settings place and align the counts. **Reset current level** and **Reset all levels** clear them after you
confirm.

## Overlay Display Settings

The **Display** tab applies to the whole overlay:

| Setting | Purpose | Range | Default |
|---------|--------------|-------|---------|
| **Overlay scale** | The size of the overlay. | 0.5 to 3 | 1 |
| **Row spacing** | The space between rows of stats. | -10 to 30 | 4 |
| **Decimal places** | The digits after the decimal point. | 0 to 4 | 2 |
| **Master font**, **Apply master font to all overlays** | One font for every part of the overlay. | | off |
| **Text shadow** | A shadow under all overlay text, in the **Color** you choose. | | on |
| **Reset all positions** | Returns every overlay element and both key viewers to their default places. | | |

The game's frame rate is not part of the overlay. Turn it on with **Show FPS** on the **General** page of
**Prism · Settings**, which opens with `Alt+P` (on a Mac, `Option+P`).
