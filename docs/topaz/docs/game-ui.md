# Game UI

Topaz can move, resize, rotate and hide the game's own UI. These settings are on the **Game UI** tab.

## Editing on screen

Press **Edit UI on screen**. The buttons at the top switch between three layers: **Game UI**, **Overlay** and **Results**.

- **Drag** a handle to move an element.
- **Drag a corner**, or **scroll**, to resize it.
- **Turn the knob** to rotate it.
- **Right-click** a handle to reset that element.

While the editor is open, hidden elements are shown with sample text so you can place them.

**Reset layout to Topaz defaults** and **Reset layout to game defaults** reset everything. A new install starts with Topaz's layout.

## Elements

Click a card under **Elements** to set an element's position, scale, weight and alignment, or to turn it off. Highlighted cards are shown in the game.

The elements are the death percentage, congratulations, strict clear, results, press to start, countdown, difficulty, modifiers and autoplay text. Judgements, the level name and the error meter also have cards, but you hide those under [Hide UI](#hide-ui).

Weights only apply when a [game font](fonts.md#game-text) is set.

## Results screen

**Custom detailed results** splits the game's block of results into separate fields. Press **Edit results on screen** to place them. Each field has its own label, scale, rotation, spacing, alignment and colours.

This follows the game's own "detailed results" setting. If that is off, the results are not shown.

## Song title

Open the **Level Name** card to set the song title's position, scale and weight, and whether it uses the overlay font.

## Hide UI

| Option | What it hides |
|--------|---------------|
| Hide all UI | Almost all of the game's UI. The other options are not needed while this is on. |
| Hit error meter | The bar that shows early and late hits. |
| Autoplay text | The autoplay status text. |
| Autoplay icon | The autoplay icon and button in the editor. |
| Autoplay controls | The autoplay controls hint. |
| No-Fail | The no-fail icon. |
| Difficulty | The difficulty display and selector. |
| Song title | The song title. |
| Beta build text | The alpha or beta build text. |
| Hide judgements | The judgement popups, all at once or by type. |

## Custom countdown

When you restart from a checkpoint, the countdown plays at the level's own tempo. On fast levels that is too quick to follow. **Misc → Slow the countdown** brings it into the range between **Minimum tempo** and **Maximum tempo** (400 to 600 BPM by default). The song keeps its pitch, and your first hit still lands on its beat. It is off by default.

## Tweaks

These are on the **Misc** tab.

- **Preview volume %**: the volume of song previews in the custom level list.
- **Hide planet orbit rings**: removes the dotted circle around each planet.
