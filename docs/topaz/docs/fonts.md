# Fonts

Topaz can change the font of the overlay, the key viewer and the game's own text. It includes no extra fonts, so add one
first.

## Add Fonts

The **Font** section of the **Appearance** page adds fonts in three ways:

- **Font packs** lists fonts that you can download. Click **Install** next to a pack; **Remove** deletes it. Other Prism mods
  can use the same packs.
- **Fonts folder** is on the **Font packs** page. Click **Open folder**, put your own `.ttf` or `.otf` files in it, then
  click **Refresh**.
- **Include system fonts** adds the fonts installed on your computer. It is off by default, and Topaz reloads when you change
  it.

## Choose a Font

Each part of Topaz has its own font setting:

| Setting | Location | Affected text |
|---------|-------------|-----------------|
| **Stats font** | **Overlay → Stats** | The stats. |
| **Font** | **Overlay → Timing**, in the settings of **Combo Display** | The combo counter. |
| **Font** | **Key Viewer** | The key viewer. |
| **Master font** | **Overlay → Display** | All of the above, while **Apply master font to all overlays** is on. |
| **Game font** | **Game UI → Layout** | The game's menus, level titles and in-level text. |

When a font has more than one weight, settings such as **Label weight** choose how bold the text is.

## Game Font

**Game default** leaves the game's fonts unchanged. With any other font, these settings appear:

| Setting | Purpose | Range |
|---------|--------------|-------|
| **Title weight** | The weight of the song title. | |
| **Game text size** | The size of the game's text, relative to its normal size. | 0.4 to 1.5 |
| **Line spacing** | The space between lines. | 0.8 to 2 |
| **Level stats size** | The size of the level statistics. | 0.4 to 1.5 |

Characters that your font does not contain keep the game's font. Text of other mods does not change.
