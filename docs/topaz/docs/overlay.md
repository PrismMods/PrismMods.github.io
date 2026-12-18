# Overlay

The **overlay** is the text and graphics that Topaz draws over a level while you play: your stats, the
timing scale, the judgement counts, the timing graph, the combo counter and the attempt counts. Its
settings are on the **Overlay** page of the settings menu, in five tabs: **Stats**, **Timing**,
**Level Info**, **Display** and **Positions**.

To open the **Overlay** page, press `Alt+T` (on a Mac, `Option+T`), click **Settings**, then click
**Overlay** in the list on the left.

## Stats

The **Stats** tab lists every stat. The switch next to a stat shows or hides it, and the arrow opens its
settings. The **Overlay** switch at the top of the tab shows or hides the whole overlay.

| Stat | On by default | Side | What it shows |
|------|---------------|------|---------------|
| **Progress** | yes | left | How far you are through the level. |
| **Accuracy** | no | left | Your accuracy, in percent. |
| **X-Accuracy** | yes | left | Your X-accuracy, in percent. |
| **X-Score** | no | left | The game's X-Score. Not available on game version 3.3. |
| **Timing Error** | no | left | How early or late you hit, in milliseconds. |
| **BPM** | yes | right | The level's BPM. |
| **Tile BPM** | yes | right | The BPM of the current tile. |
| **KPS** | yes | right | Keys per second (tile BPM ÷ 60). |
| **Song Duration** | no | left | The time played and the length of the song. |
| **Level Duration** | no | left | The time played and the length of the level. |
| **Best %** | yes | left | Your furthest progress in a run that started from 0%. |
| **Progress Bar** | yes | top edge | A thin bar that fills as you play. |

### Stat settings

The page of a stat has these settings:

- **Label**: the text in front of the value. It shows the built-in label, such as `Progress` or `TBPM`,
  until you type your own. Clear the field to return to the built-in label.
- **Position**: **Left** or **Right**, the side of the screen on which the stat appears.
- **Color**: the colours of the stat.
    - Most stats colour their value with a **gradient**: a range of colours that follows the value, for
      example from red at low accuracy to gold at 100%. **X-Accuracy**, **Tile BPM** and **KPS** can use
      another stat's gradient instead, with **Use colors from Accuracy**, **Use colors from BPM** or
      **Use colors from Tile BPM**.
    - **Label color** sets the colour of the label.
    - **X-Score**, **Song Duration** and **Level Duration** have no gradient; **Value color** sets the
      colour of their value.
    - **Timing Error** has only **Label color**: its value takes the colour of the judgement, from early
      to late.

**Best %** has a **Show in attempts block** switch, which moves it next to the attempt counts
(see [Attempt counts](#attempt-counts)). **Progress Bar** has a **Height** setting instead of a label.

The **Text** section at the bottom of the **Stats** tab applies to every stat:

- **Separator text**: the text between a label and its value. The default is ` | `.
- **Stats font**: the font of the stats. See [Fonts](fonts.md).
- **Label weight** and **Value weight**: how bold the label and the value are, when the font has more
  than one weight.

### Example: Show your accuracy on the right

This example turns on the **Accuracy** stat, moves it to the right side and renames it `ACC`.

1. Open the **Overlay** page. The **Stats** tab is selected.
2. Click the switch next to **Accuracy**.
   The switch turns on. In a level, your accuracy appears on the left side of the screen, labelled
   `Accuracy`.
3. Click the arrow next to **Accuracy**.
   The page of the **Accuracy** stat opens.
4. Click the **Label** field, delete `Accuracy` and type `ACC`.
   The label in the overlay changes to `ACC`.
5. Next to **Position**, click **Right**.
   The stat moves to the right side of the screen, with **BPM**, **Tile BPM** and **KPS**.
6. Press `Alt+T` to close the menu and start a level to see the result.

### Default colours

| Value | Gradient |
|-------|----------|
| Progress | Grey to blue, gold at 100%. |
| Accuracy and X-Accuracy | Red, orange, green, blue, then gold at 100%. |
| BPM, Tile BPM and KPS | White to blue. |
| Combo | White to blue, full blue at 1000. |

## Timing

The **Timing** tab holds four elements. The switch next to each one shows or hides it, and the arrow
opens its settings.

### Timing scale and judgements

The **Timing Scale** and the **Judgements** counts sit at the bottom centre of the screen. Both are on by
default.

- **Timing Scale**: **Y offset** (the height) and **Size**.
- **Judgements**: **Y offset**, **Size** and **Gap**, the space between the counts.

### Timing graph

The **Timing Graph** shows how many of your hits in this attempt were early or late, and by how much. It
is off by default.

- **X**, **Y**, **Width**, **Height** and **Rotation** place the graph.
- **Range (ms, 0 = auto)** sets how much time the graph covers. At `0`, Topaz chooses the range.
- **Buckets** sets the number of columns.
- **Background** draws a background behind the graph.
- The **Results screen** section can give the graph a second place on the results screen. Turn on
  **Separate results position**, then set **Results X**, **Results Y**, **Results scale** and
  **Results rotation**. When you clear the level, the graph slides there over **Move time** seconds.

### Combo display

The **Combo Display** counts your Perfect hits in a row. It sits above the centre of the screen and is on
by default. Any judgement other than Perfect breaks the combo.

- **Main**: **Font**, **Size** and **Y offset** of the whole counter, and **Gradient max**, the combo at
  which the colour reaches the end of its gradient.
    - **Count autoplay tiles**: whether tiles played by autoplay add to the combo. Autoplay never breaks
      it.
    - **Only XPerfect counts**: only X-Perfect hits add to the combo. This setting appears only on game
      versions that split Perfect into finer judgements.
- **Label**: **Text** (the default is `Perfect Combo`), **Y offset**, **Size** and a shadow with
  **Shadow X** and **Shadow Y**.
- **Count**: the **Size** and shadow of the number.
- **Pulse animation**: on each Perfect hit, the number grows and the label lifts. **Y offset**, **Scale**
  and **Duration** set how far, how much and how long.
- **Color**: the gradient of the counter.

### Example: Turn on the timing graph

1. Open the **Overlay** page and click the **Timing** tab.
2. Click the switch next to **Timing Graph**.
   The switch turns on. In a level, the graph appears and fills as you hit tiles.
3. Click the arrow next to **Timing Graph**.
4. Drag **Width** to `600` and **Height** to `120`.
   The graph becomes wider and taller.
5. Set **Range (ms, 0 = auto)** to `60`.
   The graph covers hits from 60 ms early to 60 ms late. Hits outside that range are not shown.

## Attempt counts

The **Level Info** tab holds the **Attempts** section. Both counts are off by default, and both are saved
between sessions.

- **Show attempts** counts every try on the current level.
- **Show full attempts** counts only the runs that start from 0%.
- **X**, **Y** and **Align** (**Left**, **Center** or **Right**) place the counts on screen.
- **Reset current level** and **Reset all levels** clear the counts. Each button asks **Sure?**; click it
  again to confirm.

## Overlay display settings

The **Display** tab applies to the whole overlay.

- **Overlay scale**: the size of the overlay.
- **Row spacing**: the space between rows of stats.
- **Decimal places**: how many digits appear after the decimal point.
- **Font**: **Master font** sets one font. While **Apply master font to all overlays** is on, every part
  of the overlay uses that font instead of its own font setting.
- **Shadow**: the **Text shadow** switch turns the shadow under all overlay text on or off, and
  **Color** sets its colour. The default is half-transparent black.

## Edit overlay positions

The **Positions** tab has two buttons:

- **Edit positions on screen** opens the position editor, in which you drag the overlay into place. The
  **Edit Positions** button in the hub does the same. See
  [Edit on screen](game-ui.md#edit-on-screen).
- **Reset all positions** returns the stats, the combo counter, the judgements, the timing scale, the
  attempts and both key viewers to their default places.

## Show FPS

**Show FPS** shows the frame rate in the bottom-right corner. It is in the **Prism · Settings** window,
which all Prism mods share. To open that window, press `Alt+P` (on a Mac, `Option+P`).

## Song title

Topaz can also change the size, position and font of the song title. See
[Song title](game-ui.md#song-title).
