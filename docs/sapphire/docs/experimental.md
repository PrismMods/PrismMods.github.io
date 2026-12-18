# Experimental tools

The experimental tools write repeated events, retime tiles, and move parts of the track. They are off by
default: turn on **Experimental tools** in the settings (`Alt+E` → **Features**). They write ordinary game
events, and each action is one undo step.

The experimental tools have no keys by default. Set keys for them in the settings (`Alt+E` → **Keybinds** →
**Experimental**).

## Patterns

Select two or more tiles, right-click, and choose **Patterns…**. The **Patterns** window has four tabs.

**Train** and **Ramp** repeat events that you capture first: add the events to a tile, select that tile, and
press **Capture selected tile**. Then select the tiles to write to.

- **Train** repeats the captured events. **Every (beats)** sets the distance between repeats. The distance
  follows the tempo of the chart.
- **Ramp** copies one captured event and changes its values step by step, from the start value to the end
  value you set, with an ease. **One per tile** puts one copy on each tile. **All on its tile** puts all the
  copies on the same tile.
- **Camera** adds zoom punches or rotation sways at a steady distance.
- **Retime** gives tiles with free angles an even rhythm by adding a SetSpeed to each one.
  **Uniform 1/N** makes every tile the same part of a beat, and **Fit run** keeps the total length. The tile
  after the range gets its old speed back. Retime does not work on a range with holds, pauses or free roam.

**Retime…**, in the same menu, opens the **Retime** tab directly.

### Example: Repeat a flash every two beats

1. Add the events of the flash to one tile.
2. Select two or more tiles, right-click, and choose **Patterns…**. The **Patterns** window opens.
3. Open the **Train** tab.
4. Click the tile with the flash to select it, and press **Capture selected tile**. The window lists the
   captured events.
5. Select the tiles the flash should repeat over: click the first tile, then hold `Shift` and click the last.
6. Set **Every (beats)** to `2`.
7. Press **Write train**. The flash is written every two beats across the selected tiles, as one undo step.

## Experimental tile menu actions

Right-click a tile for these actions:

- **Hide / show tile** makes that one tile invisible. Hidden tiles have a dotted ring while you edit.
- **Place track segment** moves the track from this tile on. Click to drop it; it snaps to half tiles. Hold
  `Alt` to place it freely, and press `Esc` to cancel.
