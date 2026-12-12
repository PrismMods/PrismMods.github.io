# Toolbar

The toolbar is at the top of the editor. Click a tool to turn it on, and click it again to turn it off. Hover a tool to see its name and key.

`,` switches back to the tool you used before. `Shift+.` saves the current tool and `.` returns to it.

| Tool | What it does |
|------|--------------|
| **Circular path** | Builds a circle, a star or a circle of pseudos after the selected tile. |
| **Free angle** | Aims the next tile with the mouse. |
| **Pseudo** | Turns a tile into a pseudo (동타), one tile or many at a time. |
| **Zip** | Replaces a tile with a zip. |
| **Shape library** | Opens the [shape library](shape-library.md). |
| **Magic shape** | Multiplies, creates and rotates magic shapes. |
| **Track tools** | Fades, explosions, size changes, copies and stairs. |
| **Deco tools** | Flipbooks, video frames, 3D stacks and lyrics. |
| **Inspector** | Copies the events of one tile onto others. |
| **Camera path** | Draws the camera's path over the level and plays it. |
| **VFX preview** | Hides all UI, the game's included. It stays hidden while you play. `Esc` brings it back. |
| **Hz tool** | Opens the [Hz tool](hz-tool.md). |
| **Quickchart Mode** | Turns on [quick chart mode](quick-chart.md). |

## Circular path

Select a tile, open the tool and pick a **Shape**. **Generate** builds it as one undo step.

- **Circle** is a run of evenly bent tiles. Set **Circle degrees** and **Tile count**.
- **Star** puts pseudos around a circle. Set **Pseudo per round**, **Pseudo interval** and **Pseudo angle**.
- **Pseudo circle** is a circle made only of 2-hit pseudos. The dialog shows the angles and beats of each pair as you type. **Pair spacing** keeps the pairs from folding onto each other, and **Curve the other way** bends the circle to the other side.

**Keep BPM** adds the SetSpeed that the shape needs.

## Free angle

Select one tile, then turn the tool on or hold left `Alt`. The next tile follows the cursor. Click to place it.

## Pseudo

Turn the tool on and click the selected tile. A row under the toolbar sets what the click does.

| Mode | Result |
|------|--------|
| **Flip direction** | A grace chord that turns the path. Needs an even number of keys. |
| **Keep direction** | A near-instant stack. The path after it doesn't move. |
| **Insert** | Extra hits after the tile. |
| **Midspin** | Extra hits with midspins between them. |
| **Along path** | A pseudo on every tile of a curve, which still follows the curve. |

- **▲ Upwards** / **▼ Downwards** picks the side the pseudo opens to. Sapphire adds the Twirls.
- **Keys** is the number of hits.
- **Angle** is the gap between hits. A list such as `30 60 90` gives each hit its own angle.

Select several tiles to open a dialog that changes them all, with its own angle field.

## Zip

Turn the tool on and click the selected tile. Pick the number of keys, from 4 to 16, and the length in **Beats**. The default of 2 beats is 360° in total, split evenly between the keys.

## Magic shape, Track tools and Deco tools

Each of these opens a window with tabs. A line under the tabs says what the tab does, and tile ranges follow your selection. The button at the bottom makes the change as one undo step, and the line below it says what changed.

**Try ▶** makes the change, plays it, and undoes it when you stop.

| Window | Tabs |
|--------|------|
| **Magic Shape** | **Multiply**, **Create**, **Rotate** |
| **Track Tools** | **Fade in**, **Fade out**, **Explode**, **Size**, **Multi**, **Generate**, **Stairs** |
| **Deco Tools** | **Flipbook**, **Extract**, **3D stack**, **Lyrics** |

Save the level before you use Deco Tools. File names are relative to the level folder.

## Inspector

Turn the tool on and click the selected tile to copy its events. Then right-click other tiles to paste them. The panel that appears chooses which event types are pasted.

The tool also opens the [Inspector window](events.md#inspector-window), which keeps events for later.

## Camera path

Every MoveCamera event is drawn as a dot, joined by dotted lines. Cyan dots are normal and orange ones are relative to the player. Click a dot for its details and the area it frames.

- **▶** on the details card plays that move. **▶ Play all** plays the whole path, and **▶ Selected** starts at the selected dot.
- **Play Gaps** keeps the real pauses between events.
- **Audio** plays the song alongside. It is on by default.

The preview moves the editor's camera the way the game does in play. `Esc` stops it and puts the camera back.
