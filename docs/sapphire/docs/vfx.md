# VFX and filters

This page describes the VFX window, which places ready-made effects on tiles, and the filter manager, which
shows and edits the level's filter events.

## VFX window

The **VFX** tab in the right sidebar has ready-made effects in four groups: **Camera**, **Screen**, **Tiles**
and **Tile loops**. Examples are **Zoom kick**, **Impact**, **Rainbow pseudo** and **Exit trail**.

The values of an effect are relative to what the chart already has at that tile. For example, a zoom effect
zooms in from the camera's current zoom, not from a fixed value.

### Example: Add a zoom kick on the beat

1. Select a tile, and open the **VFX** tab in the right sidebar.
2. Hover over **Zoom kick** in the **Camera** group. The selected tile previews the effect.
3. Click **Zoom kick**. It becomes the current effect, and its events are listed.
4. Right-click each tile that should have the kick. The effect's events are added to each tile.
5. Press `Space` to playtest. The camera kicks on each of those tiles.

### Change an effect

A clicked effect lists its events. Click an event to change its settings. Your changes are used every time
you place that effect. **Reset to stock** brings back the original effect.

### Brighten the track

**Whole chart at 200% opacity**, a single switch at the top of the window, draws every tile brighter than its
colour alone would.

## Filters

Click the **FILTER** tab at the bottom left, beside the pitch bar. The **Filter manager** opens on the left,
and **Filter settings** on the right. The other panels stay hidden until you choose another tab.

- The manager lists the filter events on the selected tile, then all of the game's filters. Use
  **Search filters** or **Category** to find one.
- If the tile has no filter event, choosing a filter adds one. **+ New filter event** adds another, and `×`
  deletes one.
- **◉ Preview** shows the filters that would be on at the selected tile during play. While it is on, hover
  over a filter in the list to see that filter alone.

The timeline shows one lane for each active filter.

**Filter manager ›**, in the event palette, opens the same view.

### Example: Add a filter to a tile

1. Select a tile, and click the **FILTER** tab. The **Filter manager** and **Filter settings** open.
2. Type part of a filter's name in **Search filters**. The list shows the matching filters.
3. Click a filter. Because the tile has no filter event yet, one is added, and its settings open in
   **Filter settings**.
4. Turn on **◉ Preview**. The level shows the filter as it looks at the selected tile.
