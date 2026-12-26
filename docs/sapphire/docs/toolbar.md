# Toolbar

The toolbar along the top of the editor holds the charting tools. Click a tool to turn it on or off. Each action
of a tool is one undo step.

| Tool | Purpose |
|------|--------------|
| **Circular path** | Builds a circle, a star or a circle of pseudos after the selected tile. |
| **Free angle** | Aims the next tile with the mouse. |
| **Pseudo** | Turns tiles into pseudos (동타): hits played almost at once with several keys. |
| **Zip** | Replaces a tile with a zip. |
| **Shape library** | Opens the [shape library](shape-library.md). |
| **Magic shape** | Multiplies, creates and rotates magic shapes. |
| **Track tools** | Fades, explosions, size changes, copies and stairs. |
| **Deco tools** | Flipbooks, video frames, 3D stacks and lyrics. |
| **Inspector** | Copies the events of one tile onto others. |
| **Camera path** | Draws the camera's path over the level and plays it. |
| **VFX preview** | Hides all interface, also during play. `Esc` shows it again. |
| **Hz tool** | Opens the [Hz tool](hz-tool.md). |
| **Quickchart Mode** | Turns on [quick chart mode](quick-chart.md). |

## Circular Path

Select a tile, open the tool, choose a **Shape**, and press **Generate**.

| Shape | Settings |
|-------|----------|
| **Circle** | **Circle degrees** (default 360), **Tile count** (default 24) |
| **Star** | **Pseudo per round**, **Pseudo interval**, **Pseudo angle** |
| **Pseudo circle** | A circle of two-hit pseudos. **Pair spacing** keeps the pairs apart; **Curve the other way** bends it to the other side. |

**Keep BPM** adds the SetSpeed event that keeps the song's tempo.

## Free Angle

Select one tile, then turn the tool on or hold the left `Alt` key. The next tile follows the pointer. Click to
place it.

## Pseudo

Turn the tool on and click the selected tile. A row under the toolbar sets what the click does:

| Mode | Result |
|------|--------|
| **Flip direction** | A grace chord that turns the path. Needs an even number of keys. |
| **Keep direction** | A near-instant stack. The path after it does not move. |
| **Insert** | Extra hits after the tile. |
| **Midspin** | Extra hits with midspins between them. |
| **Along path** | A pseudo after every tile. The timing stays the same, but the path can turn another way. |

**▲ Upwards** and **▼ Downwards** choose the side, and Sapphire adds the Twirls. **Keys** is the number of hits.
**Angle** is the gap between hits; a list such as `30 60 90` gives each hit its own.

To change several tiles, select them, then press `Enter` or right-click and choose **Pseudos…**. For **Along path**, the
window that opens also sets which tiles get a Twirl, and faint tiles show the result.

## Zip

Turn the tool on and click the selected tile. Choose 4 to 16 keys and the length in **Beats**. The default, 2
beats, is 360° divided between the keys.

## Magic Shape, Track Tools and Deco Tools

Each tool opens a window with tabs, and a line under the tabs describes the tab. Tile ranges follow your
selection. **Try ▶** makes the change, plays it, and undoes it when you stop.

| Window | Tabs |
|--------|------|
| **Magic Shape** | **Multiply**, **Create**, **Rotate** |
| **Track Tools** | **Fade in**, **Fade out**, **Explode**, **Size**, **Multi**, **Generate**, **Stairs** |
| **Deco Tools** | **Flipbook**, **Extract**, **3D stack**, **Lyrics** |

Save the level before you use Deco Tools: file names are relative to the level's folder.

## Inspector

Turn the tool on and click the selected tile to copy its events. Right-click other tiles to paste them. A panel
chooses which event types are pasted. The tool also opens the
[Inspector window](events.md#inspector-window).

## Camera Path

The tool draws every MoveCamera event as a dot: cyan for normal moves, orange for moves relative to the player.
Click a dot to see its details and the area it frames.

- **▶** plays one move, **▶ Play all** the whole path, and **▶ Selected** from the selected dot.
- **Play Gaps** keeps the pauses between events. **Audio** (on by default) plays the song.

`Esc` stops the preview and returns the camera.
