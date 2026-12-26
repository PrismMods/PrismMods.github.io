# Experimental Tools

Turn on **Experimental tools** (**Features** page). These tools write ordinary events, one undo step per action.
Their keys are unset by default.

## Patterns

Select two or more tiles, right-click, and choose **Patterns…**. For **Train** and **Ramp**, first capture events:
select the tile that has them and press **Capture selected tile**. Then select the tiles to write to.

| Tab | Purpose |
|-----|--------------|
| **Train** | Repeats the captured events **Every (beats)**; **Write train** |
| **Ramp** | Copies one event with values changing from start to end, **One per tile** or **All on its tile** |
| **Camera** | Zoom punches or rotation sways at a steady distance |
| **Retime** | Gives free angles an even rhythm with SetSpeed: **Uniform 1/N** or **Fit run**. Not on holds, pauses or free roam |

**Retime…** in the tile menu opens its tab.

### Step in the Ramp Tab

**Step** repeats the events of a group of tiles on the following groups, adding an amount each time.

1. Choose **Step**, select the first group of tiles, and press **Capture selected tiles**.
2. Set **Groups** and the amount for each field (`-` to go down).
3. Press **Write steps**.

With a PositionTrack, **Keep each group in one piece** keeps turned groups in shape, and **Gap between groups**
sets their distance in tiles.

## Experimental Tile Menu Actions

- **Hide / show tile** makes a tile invisible; while you edit it has a dotted ring.
- **Place track segment** moves the track from this tile on. Click to drop (snaps to half tiles; `Alt` for free
  placement).
