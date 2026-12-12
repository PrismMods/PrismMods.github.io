# Events

Events use two tabs. **Events**, on the left, is the palette you add events from. **Event settings**, on the right, shows the events on the selected tile.

## Event palette

Click an event to make it the current tool, then right-click tiles to add it. `Esc` puts it away. Categories are on the left, and **Search events** finds an event by name.

With a tile selected you can use the keys:

- `[` / `]` change the category. `Shift` goes to the first or last one.
- A digit switches to that event. The same digit again adds it.
- `Alt+Backspace` deletes every event on the selected tiles.

A tile can have only one SetSpeed. If you add a second, the first one is selected instead. If you paste one, the pasted one stays.

## Event panel

Each event type is an icon, and several events of one type form a stack. **View: List** shows a list of types instead. A tile with one event opens its settings right away.

- Click an event to open its settings. Click a stack to see what is in it.
- `Shift`-click, `Ctrl`/`Cmd`-click or drag from an empty part to select several.
- Hover an event to see its settings and values.
- Right-click an event to **Disable**, **Enable** or edit it. A disabled event has a badge with a slashed ring.

The path at the top, such as `#12 / Move Camera / 2`, shows where you are. `←` / `→` go back and forward, and `↑` goes up. On a settings page, type in the `3 / 12` field to jump to another event.

The search field lists the tile's events, in every folder, that contain all the words you type.

### Folders

**+ Folder** puts the selected events in a new folder. Drag events or folders to reorder them, drop them on a folder to move them in, or on `↑` to move them out. **Delete folder** keeps the events and moves them up one level.

Folders are saved with the level and are copied along with their events.

### Editing several events

1. Select the events and press **Edit**. The page shows the settings they all have. Settings with different values are marked `· mixed`.
2. Change what you want.
3. Press **Apply edits**. Only the settings you changed are written, as one undo step. If you leave the page without it, the changes are dropped.

For a mixed number, choose **Override** to give every event the same value, or **Operation** to calculate from each event's own value: `+5`, `-5`, `*2` or `/2`.

### JSON in comments

If the text of an editor comment is JSON, **Open in JSON editor** opens it with line numbers and colours. The line with an error is marked. **Indent** and **Minify** change the layout, and **Apply** writes it back.

## Copy and paste

Select events and press **Copy** in the event panel. Then select tiles:

- `Ctrl+V`, or **Paste** in the tile menu, **replaces** their events with the copied ones.
- `Ctrl+Shift+V` **adds** the copied events to the ones already there.

When you copy tiles afterwards, both keys work on tiles again.

## Copy panel

This panel appears when you select two or more tiles.

- **Mirror** flips the selection with **Horizontal** or **Vertical**. **Preserve beats** adds a Twirl on the first tile.
- Check the event types you want, then press **Copy** to copy the tiles with only those events.
- **Delete** removes the checked event types from every selected tile, after a confirmation. It is one undo step.

### Bulk edit

**Bulk edit** on an event type in the copy panel changes all events of that type in the selection. Tiles that will change get an amber ring.

To limit it to certain events, type their tags in the filter. Words side by side mean OR. `AND`, `OR`, `NOT` and parentheses also work.

## Inspector window

This window opens with the **Inspector** tool on the [toolbar](toolbar.md#inspector). It keeps events you want to use again.

**This session** holds folders until you close the game.

- Drag events from the event panel into the window. Each drop makes a folder, or adds to the folder you drop on.
- Drag a folder or a single event onto a tile to add it there. Hold `Shift` to replace the tile's events.
- Click a folder to see its events. Click an event to edit the copy.
- **Save** keeps the folder as a preset.

**Saved presets** stay after a restart. Click one to load it, then right-click tiles to paste it. Right-click a preset to rename it. **+ Save capture** saves the events the Inspector tool copied last.

You can also drag events straight from the event panel onto another tile.
