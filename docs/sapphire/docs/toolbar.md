# Toolbar

The toolbar runs along the top of the editor and holds Sapphire's charting tools. Click a tool to turn it on,
and click it again to turn it off. Hover over a tool to see its name and its key.

`,` switches back to the tool you used before. `Shift+.` saves the current tool, and `.` returns to the saved
tool.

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
| **VFX preview** | Hides all interface, the game's included, and keeps it hidden while you play. `Esc` shows it again. |
| **Hz tool** | Opens the [Hz tool](hz-tool.md). |
| **Quickchart Mode** | Turns on [quick chart mode](quick-chart.md). |

A *pseudo* is a group of hits that land almost at the same moment, played by pressing several keys together.

## Circular path

The circular path tool builds a run of tiles that bends evenly around a circle. Select a tile, open the tool,
and choose a **Shape**. **Generate** builds the run as one undo step.

- **Circle** is a run of evenly bent tiles. Set **Circle degrees** (360 by default) and **Tile count** (24 by
  default).
- **Star** places pseudos around a circle. Set **Pseudo per round**, **Pseudo interval** and **Pseudo angle**.
- **Pseudo circle** is a circle made only of two-hit pseudos. The dialog shows the angles and beats of each
  pair as you type. **Pair spacing** keeps the pairs from folding onto each other, and **Curve the other way**
  bends the circle to the other side.

**Keep BPM** adds the SetSpeed event that the shape needs to keep the song's tempo.

### Example: Build a full circle of 16 tiles

1. Click the tile after which the circle should start.
2. Click **Circular path** on the toolbar. Its dialog opens.
3. Set **Shape** to **Circle**, **Circle degrees** to `360` and **Tile count** to `16`.
4. Press **Generate**. Sixteen tiles appear after the selected tile and close a full circle.

Press `Ctrl+Z` once to remove the whole circle again.

## Free angle

Select one tile, then turn the tool on, or hold the left `Alt` key. The next tile follows the mouse pointer.
Click to place it.

## Pseudo

Turn the tool on and click the selected tile. A row under the toolbar sets what the click does:

| Mode | Result |
|------|--------|
| **Flip direction** | A grace chord that turns the path. It needs an even number of keys. |
| **Keep direction** | A near-instant stack. The path after it does not move. |
| **Insert** | Extra hits after the tile. |
| **Midspin** | Extra hits with midspins between them. |
| **Along path** | A pseudo on every tile of a curve, which still follows the curve. |

- **▲ Upwards** and **▼ Downwards** choose the side the pseudo opens to. Sapphire adds the Twirls it needs.
- **Keys** is the number of hits.
- **Angle** is the gap between hits. A list such as `30 60 90` gives each hit its own angle.

To change several tiles at once, select them first. A dialog opens that changes them all, with its own
**Angle** field.

### Example: Build a three-hit stack

1. Select the tile that should become a stack.
2. Click **Pseudo** on the toolbar. The row of options appears under the toolbar.
3. Choose **Keep direction**, and set **Keys** to `3`.
4. Click the selected tile. It becomes a stack of three hits, and the tiles after it stay where they were.

## Zip

Turn the tool on and click the selected tile. Choose the number of keys, from 4 to 16, and the length in
**Beats**. The default of 2 beats is 360° in total, divided evenly between the keys.

## Magic shape, Track tools and Deco tools

Each of these tools opens a window with tabs. A line under the tabs describes what the tab does, and the tile
ranges follow your selection. The button at the bottom makes the change as one undo step, and the line below
it reports what changed.

**Try ▶** makes the change, plays it, and undoes it when you stop playing. Use it to judge a change before you
keep it.

| Window | Tabs |
|--------|------|
| **Magic Shape** | **Multiply**, **Create**, **Rotate** |
| **Track Tools** | **Fade in**, **Fade out**, **Explode**, **Size**, **Multi**, **Generate**, **Stairs** |
| **Deco Tools** | **Flipbook**, **Extract**, **3D stack**, **Lyrics** |

Save the level before you use Deco Tools: file names in it are relative to the level's folder.

## Inspector

Turn the tool on and click the selected tile to copy its events. Then right-click other tiles to paste them.
The panel that appears chooses which event types are pasted.

The tool also opens the [Inspector window](events.md#inspector-window), which keeps events for later use.

## Camera path

The camera path tool draws every MoveCamera event as a dot, with dotted lines between them. Cyan dots are
normal moves, and orange dots are moves relative to the player. Click a dot to see its details and the area
it frames.

- **▶** on the details card plays that move. **▶ Play all** plays the whole path, and **▶ Selected** starts at
  the selected dot.
- **Play Gaps** keeps the real pauses between events.
- **Audio** plays the song along with the preview. It is on by default.

The preview moves the editor's camera in the same way the game does in play. `Esc` stops the preview and puts
the camera back where it was.
