# Decorations

The decoration browser is the **Decorations** tab in the left sidebar. It lists the level's decorations in
folders, and opens their settings in the decoration inspector.

The browser has two views. The icon view, with folders and thumbnails, comes first. Press **View: Icons** to
change to the list view.

## Add and find decorations

- **+ Decoration** adds an image, text, object, particle or component decoration to the folder you are in.
- **Duplicate** copies the selection, and **Delete** removes it.
- The search field finds decorations in all folders. Tag suggestions appear while you type.
- **Names: file** and **Names: tag** choose the label under each icon.
- **Group by tags: on** collects decorations that share a tag into a stack. Turn it off for one plain list.

In the icon view, the path at the top shows the folder you are in. You can type a path and press `Enter`. `←`
and `→` go back and forward, and `↑` goes up one level.

## Select decorations

| Action | Result |
|--------|--------|
| Click | Selects one decoration |
| `Shift`-click | Selects a range |
| `Ctrl`-click (`Cmd`-click on a Mac) | Adds or removes one decoration |
| Drag from an empty part | Selects everything in the rectangle |
| Arrow keys | Move the selection, when no tile is selected |
| Double-click or `Enter` | Opens a folder, or the settings of a decoration |

## Decoration folders

- **New folder** makes a folder in the folder you are in. Folders can contain other folders.
- Drag decorations onto a folder, or use **Move to ▾**. Drop them on `↑` to move them out of a folder.
- **Rename** changes the name of the selected folder. A new folder starts with its name ready to edit.
- **Delete folder** keeps what was inside, and moves it up one level.

Folders are saved with the level. Objects made by a [multitrack](multitrack.md), by
[beat drops](tiles.md#beat-drops) and by [hidden midspins](tiles.md#hidden-midspins) have folders of their own.

### Example: Put the background decorations in a folder

1. Open the **Decorations** tab in the left sidebar.
2. Press **New folder**. A folder named `untitled folder` appears, with its name ready to edit.
3. Type `Background`, and press `Enter`. The folder shows its new name.
4. Click the first background decoration, then `Ctrl`-click (`Cmd`-click on a Mac) each of the others. All of
   them are selected.
5. Drag the selection onto the **Background** folder. The decorations move into it.
6. Double-click the folder to open it. The path at the top shows `Background`, and the decorations are
   listed inside.

## Lock and hide decorations

Right-click a decoration for **Lock** and **Hide**, or press `L` and `H` while no tile is selected. Locked and
hidden decorations have a badge. Locking and hiding cannot be undone with `Ctrl+Z`; press the same key again
instead.

## Decoration inspector

Double-click a decoration to open its settings in a window of their own, with a preview at the top. The window
follows your selection.

With several decorations selected, it edits all of them. Settings with different values are marked `· mixed`.
Only what you change is written, as one undo step. For example, changing X leaves every Y as it was.

### Particle and object settings

- Particle colours can be a single colour, two colours, a gradient, two gradients or random, with editors for
  the colour and alpha stops.
- **Play**, **Stop** and **Restart** control the particle preview.
- Object decorations show all their settings, including those that depend on the object type.

Colours open the [colour wheel](level-settings.md#colour-wheel).
