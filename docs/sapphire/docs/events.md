# Events

The **Events** tab (left) is the palette. The **Event settings** tab (right) shows the events on the selected tile.

## Event Palette

Click an event, then right-click tiles to add it; `Esc` puts it away. **Search events** (`/`) finds one by name,
and `Enter` adds the top result to the selected tile. The [keys](keybindings.md#editor-keys) also switch and add
events. A tile holds one SetSpeed.

## Event Panel

![The Event settings panel with a folder and two selected events](assets/event-panel.webp)

1. **Edit**: edits the selected events together.
2. **Copy**: copies them.
3. **Delete**: deletes them.
4. **+ Folder**: puts the selected events in a folder.
5. **View: List**: switches between the list and icons.

Events of one type form a stack. Click an event to open its settings; `Shift`-click, `Ctrl`-click (`Cmd` on a Mac)
or drag from empty space to select several. Right-click for **Disable** or **Enable**. `←` `→` go back and
forward, `↑` goes up, and the `3 / 12` field jumps to an event. The search field lists events with all the words.

**+ Folder** groups the selected events. Drag to reorder or to move in and out of folders. **Delete folder** keeps
the events. Folders are saved with the level.

### Edit Several Events

Select events, press **Edit**, change settings, then press **Apply edits**. Settings that differ are marked
`· mixed`. A number has a switch:

| Mode | Result |
|------|--------|
| **Override** | Every event gets the value |
| **Operation** | Calculates from each event's value: `+5`, `-5`, `*2`, `/2` |
| **Step** | The first event gets the value, each next one adds the amount: 0, 15, 30 |

**Step** also works on positions and colors.

## Select Events

![Tiles with selected events, ringed in blue, and the bar of the Select events mode](assets/select-events.webp)

1. **All types**: limits a click to one type of event.
2. **Group**: makes a group of the selected events.
3. **Edit**: edits the settings they share.
4. **Copy**: copies them.
5. **Delete**: deletes them.
6. **Done**: leaves the mode.

Press `G`, or **Select** on the timeline. Clicks add or remove events on any tiles:

- A tile stands for all its events; `Shift`-click takes everything up to it.
- A timeline mark or event panel row stands for one event.
- Dragging over empty timeline space selects the marks in the box.

`Ctrl+C` and `Ctrl+X` (`Cmd` on a Mac) and `Delete` also act on the selected events, and `Esc` leaves the mode. Pasting a copy
keeps the distances between events. In this mode you cannot place or drag tiles.

## Event Groups

`Ctrl+G` (`Cmd+G` on a Mac) or **Group** makes the picked events a named group. The **Event groups** tab on the
right and the named bars above the timeline select a whole group (`Shift` adds it). The list turns a group on or
off, edits, renames, changes its members, ungroups or deletes it. Groups are saved with the level, which still
opens without Sapphire.

## Copy and Paste Events

Press **Copy** in the event panel, then select tiles:

- `Ctrl+V`, or **Paste** in the tile menu, **replaces** their events.
- `Ctrl+Shift+V` **adds** the copied events.

Copying tiles gives both keys back to the game.

## Copy Panel

This panel appears when two or more tiles are selected.

- **Mirror** flips them **Horizontal** or **Vertical**. **Preserve beats** adds a Twirl so the timing is kept.
- Check event types, then **Copy** takes the tiles with only those events, and **Delete** removes those events.

### Bulk Edit

**Bulk edit**, on an event type, changes all events of that type in the selection (**Override** or **Step**).
Affected tiles get an amber ring. A tag filter limits it: words side by side mean OR, and `AND`, `OR`, `NOT` and
parentheses work, as in `intro AND NOT flash`.

## Inspector Window

The **Inspector** tool on the [toolbar](toolbar.md#inspector) opens it.

**This session** keeps folders until you close the game:

- Drag events from the event panel into the window.
- Drag a folder or event onto a tile to add it; hold `Shift` to replace the tile's events.
- **Save** keeps a folder as a preset.

**Saved presets** stay after a restart. Click one, then right-click tiles to paste it. Right-click to rename.
**+ Save capture** saves what the Inspector tool last copied.

## JSON in Editor Comments

For a comment that holds JSON, **Open in JSON editor** marks errors and offers **Indent**, **Minify** and
**Apply**.
