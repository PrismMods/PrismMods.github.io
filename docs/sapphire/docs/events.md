# Events

Sapphire shows events in two tabs. **Events**, in the left sidebar, is the palette you add events from.
**Event settings**, in the right sidebar, shows the events on the selected tile. This page also describes
folders, editing several events at once, copy and paste, and the Inspector window.

## Event palette

Click an event to make it the current tool, then right-click tiles to add it. `Esc` puts the tool away. The
categories are on the left, and **Search events** finds an event by its name.

With a tile selected, you can also use these keys:

- `[` and `]` change the category. With `Shift`, they go to the first or the last category.
- A digit switches to that event. The same digit again adds it to the tile.
- `Alt+Backspace` deletes every event on the selected tiles.

A tile can have only one SetSpeed. If you add a second one, the first one is selected instead. If you paste a
SetSpeed, the pasted one is kept.

## Event panel

Each event type is shown as an icon, and several events of one type form a stack. **View: List** shows a list
of types instead. On a tile with one event, its settings open at once.

- Click an event to open its settings. Click a stack to see what is in it.
- To select several events, `Shift`-click, `Ctrl`-click (`Cmd`-click on a Mac), or drag from an empty part of
  the panel.
- Hover over an event to see its settings and values.
- Right-click an event to **Disable** it, **Enable** it, or edit it. A disabled event has a badge with a
  slashed ring.

The path at the top, such as `#12 / Move Camera / 2`, shows where you are. `←` and `→` go back and forward, and
`↑` goes up one level. On a settings page, type in the `3 / 12` field to jump to another event.

The search field lists the tile's events, in every folder, that contain all the words you type.

### Event folders

**+ Folder** puts the selected events in a new folder. Drag events or folders to reorder them; drop them on a
folder to move them into it, or on `↑` to move them out of it. **Delete folder** keeps the events and moves
them up one level.

Folders are saved with the level, and are copied together with their events.

### Edit several events

1. Select the events, and press **Edit**. The page shows the settings that all of them have. A setting whose
   values differ is marked `· mixed`.
2. Change the settings you want.
3. Press **Apply edits**. Only the settings you changed are written, as one undo step. If you leave the page
   without pressing it, the changes are dropped.

A mixed number has a chip beside it that switches between two modes. **Override** gives every event the same
value. **Operation** calculates from each event's own value, for example `+5`, `-5`, `*2` or `/2`.

### Example: Make three camera moves twice as long

1. Select a tile that has three MoveCamera events with different durations, and open the **Event settings**
   tab.
2. Click the MoveCamera stack. The three events are listed.
3. Drag across the three events to select them, and press **Edit**. The page shows their shared settings,
   and the duration is marked `· mixed` because the three durations differ.
4. Click the chip beside the duration until it shows **Operation**, then type `*2` in the field.
5. Press **Apply edits**. Each event's duration is now twice its old value, and the change is one undo step.

### JSON in editor comments

If the text of an editor comment is JSON, **Open in JSON editor** opens it with line numbers and colours. The
line that has an error is marked. **Indent** and **Minify** change the layout, and **Apply** writes the text
back.

## Copy and paste events

Select events, and press **Copy** in the event panel. Then select tiles:

- `Ctrl+V`, or **Paste** in the tile menu, **replaces** their events with the copied ones.
- `Ctrl+Shift+V` **adds** the copied events to the ones already there.

When you next copy tiles, both keys work on tiles again.

### Example: Give two tiles the same effects

1. Select the tile whose events you want to reuse, and open the **Event settings** tab.
2. Select the events to copy, and press **Copy**.
3. Click another tile, then hold `Shift` and click a second tile to select both.
4. Press `Ctrl+Shift+V`. The copied events are added to both tiles, and their own events are kept.

## Copy panel

This panel appears when you select two or more tiles.

- **Mirror** flips the selection with **Horizontal** or **Vertical**. **Preserve beats** adds a Twirl on the
  first tile, so that the timing stays the same.
- Check the event types you want, then press **Copy** to copy the tiles with only those events.
- **Delete** removes the checked event types from every selected tile, after a confirmation. It is one undo
  step.

### Bulk edit

**Bulk edit**, on an event type in the copy panel, changes all events of that type in the selection. Tiles
that will change get an amber ring.

To limit the change to certain events, type their tags in the filter. Words side by side mean OR. `AND`, `OR`,
`NOT` and parentheses also work. For example, `intro AND NOT flash` matches events tagged `intro` that are not
also tagged `flash`.

## Inspector window

This window opens with the **Inspector** tool on the [toolbar](toolbar.md#inspector). It keeps events that you
want to use again.

**This session** holds folders until you close the game.

- Drag events from the event panel into the window. Each drop makes a folder, or adds to the folder you drop
  them on.
- Drag a folder or a single event onto a tile to add it there. Hold `Shift` to replace the tile's events
  instead.
- Click a folder to see its events. Click an event to edit the copy.
- **Save** keeps the folder as a preset.

**Saved presets** stay after a restart. Click one to load it, then right-click tiles to paste it. Right-click a
preset to rename it. **+ Save capture** saves the events that the Inspector tool copied last.

You can also drag events from the event panel directly onto another tile.
