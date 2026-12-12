# Event timeline

The timeline is docked at the bottom of the editor. It shows the level's events at their time in the song.

- Click a marker to select its tile. Click or drag on an empty part to move the playhead.
- Zoom with the `−` / `+` buttons or the `-` and `=` keys.
- Drag the top edge to make the lanes taller. The audio track has its own edge to drag.

The game's round play and rewind buttons are hidden while Sapphire is on. The timeline has a play button, and `Space` still works.

In quick chart mode the timeline slides off the screen. The tabs and the play controls stay.

## Tabs

The tabs at the bottom left, beside the pitch bar, change what the timeline shows.

| Tab | Shows |
|-----|-------|
| **EVENTS** | All events, one lane per category |
| **CAM** | Camera keyframes |
| **DECO** | Decoration events, one lane per tag |
| **FILTER** | Filter events, one lane per filter, with the [filter manager](vfx.md#filters) |

## Chips

The chips above the right end of the timeline switch settings you change often: [Edit or Play mode](playback.md), hitsounds, difficulty, **NO FAIL** and **AUTO** (autoplay).

## Camera keyframes

The **CAM** tab shows MoveCamera events in three lanes: **Position**, **Rotation** and **Zoom**. A bar shows how long each move lasts.

- Click a keyframe to select it. A row of fields for its beats, position, rotation and zoom appears.
- Drag its diamond to move it to another tile.
- Right-click an empty part of a lane to add a keyframe there.
- Right-click a keyframe to choose an ease from a grid of curves. This works in the **DECO** and **FILTER** tabs too.
- **Custom** in that grid opens an editor where you drag two control points. **Apply** turns the curve into short Linear moves. **Segments** sets how many.

### Graph view

**Graph** opens a graph of the values over time, with tabs for **Position**, **X**, **Y**, **Rotation** and **Zoom**. Drag a diamond to change its value or its time, and right-click it to choose an ease. **X·Y** keeps X and Y together when you move a keyframe.

## The song's waveform

The **AUDIO** track at the foot of the timeline shows the song's waveform, lined up with the events and the level offset.

**♪ AUDIO** shows or hides it. If the song isn't loaded yet, clicking it loads the song. The button lights up while the track is shown or loading. **Song waveform** in `Ctrl+E` is the same switch.

To find the tempo or the offset, open the [Audio window](audio.md).
