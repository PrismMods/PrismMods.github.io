# Game UI

Topaz can move, resize, rotate and hide the game's own UI: the text and icons that *A Dance of Fire and
Ice* draws during a level and on the results screen. These settings are on the **Game UI** page, in two
tabs: **Hide UI** and **Layout**.

To open the **Game UI** page, press `Alt+T` (on a Mac, `Option+T`), click **Settings**, then click
**Game UI** in the list on the left.

## Edit on screen

The **position editor** places elements by dragging them on the screen. It has three **layers**, each a
group of elements:

- **Game UI**: the game's own UI during a level.
- **Overlay**: the Topaz overlay and key viewers.
- **Results**: the results screen.

There are four ways to open the editor:

- The **Edit Positions** button in the hub opens it on the **Overlay** layer.
- **Edit positions on screen** on **Overlay → Positions** opens it on the **Overlay** layer.
- **Edit UI on screen** on **Game UI → Layout** opens it on the **Game UI** layer.
- **Edit results on screen** on **Game UI → Layout** opens it on the **Results** layer.

While the editor is open, the settings menu is hidden. A frame called a **handle** surrounds each
element, and the **Edit Positions** card at the side of the screen shows:

- The three layers, as buttons at the top. Click one to switch to it.
- A list of every element of the layer, including elements that overlap, sit off the screen or are
  turned off (marked **Off**). Click an element to select it.
- **Horizontal** and **Vertical**: the position of the selected element's middle, in percent of the
  screen from the bottom-left corner. `50` and `50` is the centre of the screen.
- **Size** and **Rotation** of the selected element.
- **Reset**, which returns the selected element to its default place.
- **Done**, which closes the editor.

On the screen:

- **Drag** a handle to move an element. Hold `Shift` to move it along one axis only.
- **Drag a corner grip**, or **scroll** over the handle, to resize the element.
- **Drag the knob** to rotate the element. Hold `Shift` to turn it in steps of 15°.
- **Right-click** a handle to reset that element.
- Press `Ctrl+Z` (on a Mac, `Cmd+Z`) to undo.

Elements that the game shows only at certain moments, such as the death percentage, keep a dimmed handle,
so that you can place them without playing.

### Example: Move the combo counter higher

1. Press `Alt+T` (on a Mac, `Option+T`).
   The hub appears.
2. Click **Edit Positions**.
   The hub closes. Handles appear around the overlay elements, and the **Edit Positions** card lists the
   elements of the **Overlay** layer.
3. In the list, click **Combo**.
   The handle of the combo counter is selected.
4. Drag the handle upward.
   The combo counter follows the pointer.
5. To place it exactly, click the **Vertical** field, type `70` and press `Enter`.
   The middle of the combo counter moves to 70% of the screen height.
6. Click **Done**.
   The editor closes, and the combo counter keeps its new place.

### Reset the layout

**Game UI → Layout** has two buttons that reset every element at once:

- **Reset layout to Topaz defaults** returns to the layout that Topaz uses after a new install.
- **Reset layout to game defaults** returns to the game's own layout.

Each button asks **Sure?**; click it again to confirm.

## Game UI elements

The **Elements** section of **Game UI → Layout** lists the elements of the game's UI: **Death %**,
**Press To Start**, **Countdown**, **Difficulty**, **Modifiers** and **Autoplay Text**. The switch next to
an element shows or hides it, and the arrow opens its settings:

- **Position X**, **Position Y**, **Scale** and **Rotation**.
- **Weight** and **Align** (**Left**, **Center** or **Right**), for elements that are text. **Weight**
  appears only when a [game font](fonts.md#game-font) with more than one weight is chosen.
- **Reset to default**.

Three more entries open their own pages:

- **Judgements**: the **Size** of the judgement popups, and their weight.
- **Level Name**: the song title. See [Song title](#song-title).
- **Error Meter**: turn on **Override position** to set the meter's **Position X**, **Position Y** and
  **Scale**.

To hide the judgements, the error meter or the song title, use [Hide UI](#hide-ui).

## Results screen

The **Results Screen** section of **Game UI → Layout** places the elements of the results screen:
**Congrats**, **Strict Clear** and **Results**.

**Custom detailed results** splits the game's single block of results into separate fields, one for each
value. While it is on, the section lists each field with a switch to show or hide it and an arrow to its
settings: **Label**, **X**, **Y**, **Scale**, **Rotation**, **Spacing (0 = default)**, **Label align**,
**Value align**, **Label color** and **Value color**. **Field spacing** sets the space between fields,
and **Edit results on screen** opens the position editor on the **Results** layer.

**Custom detailed results** follows the game's own "detailed results" setting. If that setting is off,
neither the game's block nor the custom fields are shown.

## Song title

The **Level Name** page in the **Elements** section sets the song title's **Position X**, **Position Y**,
**Scale** and weight. When a [game font](fonts.md#game-font) is chosen, **Use overlay font** gives the
song title the overlay's font. While the game keeps its own font, the song title follows it.

## Hide UI

The **Hide UI** tab hides parts of the game's UI. The **Hide UI** switch at the top of the tab turns all of
these options on or off at once.

| Option | What it hides | Default |
|--------|---------------|---------|
| **Hide all UI** | Almost all of the game's UI. While it is on, the other options are not shown. | off |
| **Hit error meter** | The bar that shows early and late hits. | off |
| **Autoplay text** | The autoplay status text. | off |
| **Autoplay icon** | The autoplay icon and button in the editor. | off |
| **No-Fail** | The no-fail icon. | off |
| **Difficulty** | The difficulty display and selector. | off |
| **Song title** | The song title. | off |
| **Beta build text** | The alpha or beta build text. | on |
| **Autoplay controls** | The autoplay controls hint. | off |

The **Judgements** section hides the judgement popups. Turn on **Hide judgements**, then turn on
**All judgements**, or choose types one by one: **Perfects**, **E/LPerfects**, **Early/Late**,
**Misses** and **Deaths**. On game versions that split Perfect into finer judgements, **XPerfects** also
appears.

### Example: Hide the hit error meter and the autoplay text

1. Open the **Game UI** page. The **Hide UI** tab is selected.
2. In the **Individual** section, click the switch next to **Hit error meter**.
   The switch turns on. In a level, the hit error meter is no longer shown.
3. Click the switch next to **Autoplay text**.
   The autoplay status text is no longer shown.
4. To show both again, click the two switches again.

## Custom countdown

When you restart from a checkpoint, the game replays the tiles before it at the level's own tempo. Above
about 600 BPM, that countdown is too fast to follow. **Slow the countdown** changes the speed of those tiles
by a power of two until the ticks fall between **Minimum tempo** and **Maximum tempo**, and moves the
audio by the same amount. The song keeps its pitch, and your first real hit still lands on its beat. The
option is off by default; the range is 400 to 600 BPM by default.

1. Press `Alt+T` (on a Mac, `Option+T`), then click **Settings**.
2. In the list on the left, click **Misc**. The **Tweaks** tab is selected.
3. In the **Custom countdown** section, turn on **Slow the countdown**.
   **Minimum tempo** and **Maximum tempo** appear.
4. Restart a fast level from a checkpoint.
   The countdown ticks at a tempo between 400 and 600 BPM.

## Tweaks tab

The **Misc → Tweaks** tab also has two small changes:

- **Preview volume %**, in the **Custom levels** section: the volume of song previews in the custom level
  list.
- **Hide planet orbit rings**, in the **Gameplay** section: removes the dotted circle around each planet.
