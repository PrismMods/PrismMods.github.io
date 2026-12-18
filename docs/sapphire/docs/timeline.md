# Event timeline

The event timeline is docked at the bottom of the editor. It shows the level's events at their time in the
song, so that you can see where effects start and how long they last.

- Click a marker to select its tile. Click or drag on an empty part of the timeline to move the playhead.
- Zoom with the `−` and `+` buttons, or with the `-` and `=` keys.
- Drag the top edge of the timeline to make the lanes taller. The audio track has its own edge to drag.

While Sapphire is on, the game's round play and rewind buttons are hidden. The timeline has its own play
button, and `Space` still starts a playtest.

In quick chart mode, the timeline slides off the screen. The tabs and the play controls stay.

## Timeline tabs

The tabs at the bottom left, beside the pitch bar, change what the timeline shows.

| Tab | Shows |
|-----|-------|
| **EVENTS** | All events, one lane per category |
| **CAM** | Camera keyframes |
| **DECO** | Decoration events, one lane per tag |
| **FILTER** | Filter events, one lane per filter, with the [filter manager](vfx.md#filters) |

## Timeline chips

The chips above the right end of the timeline switch settings that you change often:
[Edit or Play mode](playback.md), hitsounds, difficulty, **NO FAIL** and **AUTO** (autoplay).

## Camera keyframes

A *keyframe* is one MoveCamera event, shown as a diamond at its time. The **CAM** tab shows the keyframes in
three lanes: **Position**, **Rotation** and **Zoom**. A bar after each diamond shows how long the move lasts.

- Click a keyframe to select it. A row of fields for its beats, position, rotation and zoom appears.
- Drag its diamond to move it to another tile.
- Right-click an empty part of a lane to add a keyframe there.
- Right-click a keyframe to choose an ease from a grid of curves. This also works in the **DECO** and
  **FILTER** tabs.
- **Custom**, in the same grid, opens an editor in which you drag two control points. **Apply** turns the
  curve into a series of short Linear moves, and **Segments** sets how many.

### Example: Zoom the camera in at a drop

1. Click the **CAM** tab. The timeline shows the **Position**, **Rotation** and **Zoom** lanes.
2. Right-click the **Zoom** lane at the time of the drop. A new keyframe appears there.
3. Click the keyframe. A row of fields appears.
4. Set the zoom to `150` and the beats to `2`. The bar after the diamond grows to two beats long.
5. Right-click the keyframe, and choose an ease from the grid, for example one that starts fast and ends slow.
6. Press `Space` to play from the playhead. At the drop, the camera zooms in over two beats with the chosen
   ease.

### Graph view

**Graph** opens a graph of the values over time, with tabs for **Position**, **X**, **Y**, **Rotation** and
**Zoom**. Drag a diamond to change its value or its time, and right-click it to choose an ease. **X·Y** keeps X
and Y together when you move a keyframe.

## Song waveform track

The **AUDIO** track at the bottom of the timeline shows the song's waveform, lined up with the events and the
level's offset.

**♪ AUDIO** shows or hides the track. If the song is not loaded yet, clicking it loads the song. The button
lights up while the track is shown or loading. **Song waveform** in the settings (`Alt+E`) is the same switch.

To find the tempo or the offset of the song, open the [Audio window](audio.md).
