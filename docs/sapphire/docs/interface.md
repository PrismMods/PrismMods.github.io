# Skin and panels

Sapphire gives the editor a dark look with a blue accent. This page describes its windows, backups, undo, key
hints and language. You can change the accent colour with **Accent color** in the settings (`Alt+E`). The
power button in the top-right corner brings back the game's own look.

## Move, resize and dock windows

Drag a window by its title to move it, and by its edge to resize it. Most windows can also go into a
[sidebar](level-settings.md#sidebar-tabs-and-windows).

Windows keep their place until you close the game. To keep them after a restart as well, turn on
**Keep panel layout after restart** in the settings (`Alt+E` → **Misc**).

Windows fade in and out. **Animation duration**, on the **Appearance** tab, sets how long the fade takes (0.11
seconds by default, up to 0.6), and **Panel animations** turns the effect off.

## File menu and backups

The file button opens a menu with the game's file actions and Sapphire's backups:

- **Back up .adofai only** copies the level file.
- **Back up all files** copies the whole level folder. Save the level at least once first.
- **Backup location…** chooses where the copies go. By default, they go to a `Backups` folder inside
  Sapphire's mod folder.

Backups include changes you have not saved yet, and have the date and time in their name.

### Example: Back up a level before a big change

1. Open the file menu with the file button.
2. Choose **Back up all files**. A copy of the level folder, including unsaved changes, is written to the
   backup location.
3. To find the copy, open the `Backups` folder inside Sapphire's mod folder: open your game folder (see
   [Install](install.md#find-your-game-folder)), then `Mods` (or `UMMMods` under MelonLoader), then
   `Sapphire`, then `Backups`. The newest copy has the current date and time in its name.

## Undo steps

The game adds an undo step each time you select a tile. Sapphire leaves those steps out, so `Ctrl+Z` goes
straight back to your last edit, and selecting a tile does not clear the redo history. To get the game's
behaviour back, turn off **Exclude tile selection from undo history** in the settings (`Alt+E` → **Misc**).

## Key hints

The text in the bottom-right corner lists the keys you can use at the moment. Keys that belong to a button are
shown when you hover over the button.

A key leaves the list once you have used it three times in a session. **Show learned key hints again**, in
the settings (`Alt+E` → **Keybinds**), brings them back. The **Key hints** switch in the settings turns the
list off.

## Prism windows

Sapphire shares two windows with the other Prism mods. `Alt+P` opens the settings of every installed Prism mod
in one place, and `Alt+D` opens the debug window. `Esc` closes them.

## Interface language

Sapphire is available in English and Korean, and follows the game's language by default. To choose one,
use **Language** in the settings (`Alt+E`).
