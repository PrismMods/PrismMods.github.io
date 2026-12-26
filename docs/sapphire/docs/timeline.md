# Event Timeline

The timeline at the bottom of the editor shows events at their time in the song. It replaces the game's play and
rewind buttons; `Space` still starts a playtest.

![The top bar of the timeline, with its tabs on the left and the playtest options on the right](assets/timeline.webp)

1. **EVENTS**: the first of the [timeline tabs](#timeline-tabs).
2. **Select**: [selects events](events.md#select-events).
3. **NORMAL**: the difficulty.
4. **NO FAIL**: a playtest continues after a miss.
5. **AUTO**: autoplay.

Click a marker to select its tile. Click or drag an empty part to move the playhead. Zoom with `−` and `+`, the
`-` and `=` keys, or the wheel while you hold `Ctrl` (`Cmd` on a Mac). Drag the top edge to make the strip taller, or click
it to fold the strip. A click on a tab opens the strip again.

## Timeline Tabs

| Tab | Contents |
|-----|-------|
| **EVENTS** | All events, one lane per category |
| **CAM** | Camera keyframes |
| **DECO** | Decoration events, one lane per tag |
| **FILTER** | Filter events, one lane per filter, with the [filter manager](vfx.md#filters) |

The chips at the top right switch [Edit or Play mode](playback.md), hitsounds,
[resolution](interface.md#misc-settings), difficulty, **NO FAIL** and **AUTO**.

## Lanes

![The left side of the timeline: four lanes, with the VFX lane open](assets/timeline-lanes.webp)

1. The arrow beside **VFX** is down: the lane is open.
2. An open lane has one row for each type of event, and a bar for each event.

| Task | Action |
|----|---------|
| Change one lane's height | Drag the line under its name |
| Show one lane alone | Click its name; click again for all |
| Show each event as a bar as long as it lasts | Click the arrow beside the lane's name |
| Make all lanes the same height | Press `Alt+L` or the button beside the zoom buttons |

A bar starts at the tile plus the event's angle offset. Click it to open the event.

## Camera Keyframes

A keyframe is one MoveCamera event. The **CAM** tab has **Position**, **Rotation** and **Zoom** lanes; a bar after
each diamond shows the duration.

| Task | Action |
|----|---------|
| Edit beats, position, rotation or zoom | Click the keyframe |
| Move it to another tile | Drag its diamond |
| Add a keyframe | Right-click an empty part of a lane |
| Choose an ease | Right-click the keyframe (also in **DECO** and **FILTER**) |

**Custom**, among the eases, opens a curve with two control points. **Apply** turns it into short Linear moves;
**Segments** sets how many.

### Graph View

**Graph** plots the values over time, with tabs **Position**, **X**, **Y**, **Rotation** and **Zoom**. Drag a
diamond to change its value or time, and right-click it for an ease. **X·Y** keeps X and Y together.
