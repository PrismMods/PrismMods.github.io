# Game UI

The **Game UI** page moves, resizes, rotates and hides the interface that *A Dance of Fire and Ice* draws during a level
and on the results screen. It has two tabs: **Hide UI** and **Layout**.

## Edit Positions

The **position editor** places elements by dragging them on the screen. Open it with one of these buttons; each opens the
editor on a different **layer**, a group of elements. You can change the layer in the editor.

| Button | Layer |
|--------|-------|
| **Edit Positions** in the hub, or **Edit positions on screen** on **Overlay → Display** | **Overlay**: the Topaz overlay and key viewers |
| **Edit UI on screen** on **Game UI → Layout** | **Game UI**: the game's interface during a level |
| **Edit results on screen** on **Game UI → Layout** | **Results**: the results screen |

![The position editor over a level, with the left stats panel selected](assets/edit-positions.webp)

1. The name of the selected element, below its frame.
2. **Done**: closes the editor.
3. The layers.
4. **Horizontal** and **Vertical**: the position of the element.
5. **Reset this element**: returns the element to its default place.

Each element has a frame. Elements that the game shows only at certain moments, such as the death percentage, have a
dimmed frame, so that you can place them without playing.

| Action | Result |
|--------|--------|
| Drag an element | Moves it. Hold `Shift` to move it in one direction only. |
| Arrow keys | Move the selected element by 1 px. |
| Scroll over an element, or drag a corner | Resizes it. |
| Drag the knob | Rotates it. Hold `Shift` for steps of 15°. |
| Right-click an element | Resets it. |
| `Ctrl+Z` (on a Mac, `Cmd+Z`) | Undoes the last change. |

The **Edit Positions** card shows the selected element as numbers. **Horizontal** and
**Vertical** are the position of its middle, in percent of the screen from the bottom-left corner: `50` and `50` is the
center. **Size** is 0.25 to 4, and **Rotation**, for elements that can turn, is 0° to 360°. **Reset this element**
returns it to its default place, and **Done** closes the editor.

**Game UI → Layout** can also reset every element of the game's interface at once: **Reset layout to Topaz defaults** or
**Reset layout to game defaults**.

## Game UI Elements

The **Elements** section of **Game UI → Layout** lists the parts of the game's interface. The switch shows or hides a part,
and the arrow opens its position, **Scale**, **Rotation** and, for text, **Align** and **Weight**. **Weight** requires a
[game font](fonts.md#game-font) with more than one weight.

Three entries differ:

- **Judgements** sets the size of the judgement text.
- **Level Name** is the song title. With a game font chosen, **Use overlay font** gives it the font of the overlay.
- **Error Meter** moves only while **Override position** is on.

## Results Screen

The **Results Screen** section of **Game UI → Layout** places **Congrats**, **Strict Clear** and **Results** in the same way.

**Custom detailed results** replaces the game's single block of results with one field for each value. Each field has its own
switch, label, position, size, alignment and colors, and **Field spacing** sets the distance between the name of a field and
its value. The fields appear only while the game's own "detailed results" setting is on.

## Hide UI

The switch at the top of the **Hide UI** tab turns all of these options on or off at once. **Hide everything** hides the whole
interface while you play, including the Topaz overlay and key viewer.

| Option | Hidden element | Default |
|--------|---------------|---------|
| **Hit error meter** | The bar that shows early and late hits. | off |
| **Autoplay text** | The autoplay status text. | off |
| **Autoplay icon** | The autoplay icon and its button in the editor. | off |
| **No-Fail** | The no-fail icon. | off |
| **Difficulty** | The difficulty display and selector. | off |
| **Song title** | The names of the song and the artist. | off |
| **Beta build text** | The version number that beta builds show in a corner. | on |
| **Autoplay controls** | The hint with the autoplay controls. | off |

### Judgements

**Hide judgements** hides the judgement text that appears at each hit. It depends on your game version:

- **ADOFAI 3.4.0**: a list of choices, from **Nothing** to **All judgements**. This is the game's own setting, and changing it
  turns on the game's Competitive Mode. **Also hide** hides single judgements that your choice leaves visible.
- **ADOFAI 3.3**: a switch, with one option for each judgement.
