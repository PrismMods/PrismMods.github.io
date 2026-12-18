# Fonts

Topaz can change the font of the overlay, of the key viewer and of the game's own text. This page explains
how to add fonts and where to choose them.

## Add fonts

Topaz comes without extra fonts, to keep the download small. There are three ways to add them:

- **Font packs**: install a pack from the **Appearance** page. All Prism mods can use the packs you
  install.
- **Your own files**: put `.ttf` or `.otf` files in the `Fonts` folder inside the `Topaz` folder.
- **System fonts**: turn on **Include system fonts** on the **Appearance** page to list the fonts
  installed on your computer. Topaz reloads when you change this setting.

### Example: Install a font pack and use it for the stats

1. Press `Alt+T` (on a Mac, `Option+T`), then click **Settings**.
2. In the list on the left, click **Appearance**.
3. In the **Font** section, click **Font packs**.
   The page shows **Loading…**, then a list of packs, each with its name, a short note and its size.
4. Click **Install** next to the pack you want.
   The row shows **Installing…**. When the pack is installed, the button changes to **Remove**.
5. In the list on the left, click **Overlay**. The **Stats** tab is selected.
6. In the **Text** section at the bottom of the tab, choose a font of the new pack next to
   **Stats font**.
   The stats in the overlay change to the new font.

**Refresh list** reloads the list of packs, and **Open Fonts folder** opens the `Fonts` folder in File
Explorer or Finder.

## Where fonts are used

Each part of Topaz has its own font setting:

| Setting | Where to find it | What it changes |
|---------|------------------|-----------------|
| **Stats font** | **Overlay → Stats**, **Text** section | The stats. |
| **Font** | **Overlay → Timing**, **Combo Display**, **Main** section | The combo counter. |
| **Font** | **Key Viewer**, **Display** section | The key viewer. |
| **Master font** | **Overlay → Display**, **Font** section | Every part of the overlay, while **Apply master font to all overlays** is on. |
| **Game font** | **Game UI → Layout**, **Game text** section | The game's menus, HUD and level titles. |

Where a font has more than one weight, settings such as **Label weight**, **Value weight** and
**Count weight** choose how bold each piece of text is.

## Game font

**Game font** changes the game's own text. **Game default** leaves the game's fonts unchanged. When you
choose any other font, these settings appear:

- **Title weight**: how bold the level titles are.
- **Game text size**: the size of the game's text, compared with the game's own size.
- **Line spacing**: the space between lines.
- **Level stats size**: the size of the level statistics.

Each part of the game's UI can also have its own weight. See [Game UI elements](game-ui.md#game-ui-elements).

If your font is missing a character, the game's original font is used for that character. Topaz does not
change the text of other mods.

### Example: Use your own font for the game's text

1. Press `Alt+T` (on a Mac, `Option+T`), then click **Settings**.
2. In the list on the left, click **Game UI**, then click the **Layout** tab.
3. In the **Game text** section, choose a font next to **Game font**.
   The game's menus and HUD change to that font, and **Title weight**, **Game text size**,
   **Line spacing** and **Level stats size** appear.
4. Drag **Game text size** to `0.9`.
   The game's text becomes slightly smaller.
5. To undo the change, choose **Game default** next to **Game font**.
   The game's own fonts return.
