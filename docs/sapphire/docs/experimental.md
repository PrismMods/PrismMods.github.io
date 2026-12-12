# Experimental tools

These tools are off by default. Turn on **Experimental tools** in `Ctrl+E` → **Features**. They write ordinary game events, and each action is one undo step.

They have no keys by default. Set them in `Ctrl+E` → **Keybinds** → **Experimental**.

[Multitrack](multitrack.md) used to be here. It now works without this setting.

## Patterns

Select two or more tiles, right-click and choose **Patterns…**. The window has four tabs.

**Train** and **Ramp** repeat events that you capture first: add the events to a tile, select it and press **Capture selected tile**. Then select the tiles to write to.

- **Train** repeats the captured events. **Every (beats)** sets the distance. It follows the tempo of the chart.
- **Ramp** copies one captured event and changes its values step by step, from the start value to the end value you set, with an ease. **One per tile** puts one copy on each tile. **All on its tile** puts all copies on the same tile.
- **Camera** adds zoom punches or rotation sways at a steady distance.
- **Retime** gives tiles with free angles an even rhythm by adding a SetSpeed to each one. **Uniform 1/N** makes every tile the same part of a beat, and **Fit run** keeps the total length. The tile after the range gets its old speed back. It doesn't work on a range with holds, pauses or free roam.

**Retime…** in the same menu opens that tab directly.

## Tile menu

Right-click a tile:

- **Hide / show tile** makes that one tile invisible. Hidden tiles have a dotted ring while you edit.
- **Place track segment** moves the track from this tile on. Click to drop it. It snaps to half tiles. Hold `Alt` for free placement, and press `Esc` to cancel.
