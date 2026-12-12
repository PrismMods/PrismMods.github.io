# Overlay

The overlay shows your stats during a level. Its settings are on the **Overlay** tab. Each stat is a card: click the card to open its settings, including **Enabled**. Highlighted cards are shown in the game.

## Stats

| Stat | On by default | Side | What it shows |
|------|---------------|------|---------------|
| Progress | yes | left | How far you are through the level. |
| Accuracy | no | left | Accuracy %. |
| X-Accuracy | yes | left | X-accuracy %. |
| X-Score | no | left | The game's X-Score. Not available on game version 3.3. |
| Timing Error | no | left | How early or late you hit, in milliseconds. |
| BPM | yes | right | The level's BPM. |
| Tile BPM | yes | right | The BPM of the current tile. |
| KPS | yes | right | Keys per second (tile BPM ÷ 60). |
| Song Duration | no | left | Elapsed time and length of the song. |
| Level Duration | no | left | Elapsed time and length of the level. |
| Progress Bar | yes | top edge | A thin bar that fills as you play. |
| Best % | yes | left | Your furthest progress in a run from 0%. It can also sit with the attempts. |

Each stat can have its own:

- **Label**: your own text in place of the built-in name.
- **Position**: left or right.
- **Colours**: a gradient over the value's range, or one colour. X-accuracy, tile BPM and KPS can copy the colours of a related stat.

These settings apply to all stats:

- **Separator text**: the text between a label and its value. The default is ` | `.
- **Label weight** and **Value weight**: used when the font has those weights.
- **Text shadow**: one switch and colour for all overlay text.
- **Overlay scale**, **Row spacing** and **Decimal places**.

**Enable** at the top turns all stats on or off. The combo counter has its own switch.

### Default colours

| Value | Gradient |
|-------|----------|
| Progress | Grey to blue, gold at 100%. |
| Accuracy and X-accuracy | Red, orange, green, blue, then gold at 100%. |
| BPM, tile BPM and KPS | White to blue. |
| Combo | White to blue, full blue at 1000. |

## Timing scale and judgements

The timing scale and the judgement counts sit at the bottom centre. You can set the height and size of each, and the gap between the counts.

## Timing graph

The timing graph shows how many of your hits in this attempt were early or late, and by how much. It is off by default.

- **Position**, **Width**, **Height** and **Rotation** place the graph.
- **Range (ms, 0 = auto)** sets how much time the graph covers.
- **Buckets** sets the number of columns.
- **Separate results position** gives the graph a second place on the results screen. It moves there when you clear the level.

## Combo

The combo counter sits above the centre of the screen. Any judgement other than Perfect breaks the combo.

- **Text**: the label above the number. The default is `Perfect Combo`.
- **Size** and **Y offset**: for the whole counter, the label and the number.
- **Pulse animation**: on each perfect hit, the number grows and the label lifts.
- **Count autoplay tiles**: whether autoplay adds to the combo. Autoplay never breaks it.
- **Only XPerfect counts**: only X-Perfect hits add to the combo.
- **Shadow** and **weight**: separate for the label and the number.

## Attempts

**Show attempts** counts your tries on each level. **Show full attempts** counts only runs that start from 0%. Both are off by default, and both counts are saved between sessions.

You can place the attempts anywhere on screen. **Reset current level** and **Reset all levels** clear the counts.

## Moving things on screen

Press **Edit positions on screen** to drag the overlay into place. See [Editing on screen](game-ui.md#editing-on-screen).

## FPS

**Show FPS** is in the Prism settings window, and all Prism mods share it. Open the window with `Alt+P` (`Option+P` on a Mac), or `Alt+Shift+S` with older versions of PrismLib.

## Song title

Topaz can also change the size, position and font of the song title. See [Game UI](game-ui.md#song-title).
