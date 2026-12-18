# Keybindings

This page lists Sapphire's default keys and explains how to change them. Every key on this page can be
changed in the settings: open them with `Alt+E` and choose the **Keybinds** tab.

## Change a key

The following steps give **Multitrack: edit as track / back**, which has no key by default, the key `F8`:

1. Press `Alt+E` to open the settings, and click the **Keybinds** tab.
2. Find the row **Multitrack: edit as track / back** in the **Tools** group, and click the key field on it.
   The row waits for a new key.
3. Press `F8`. The row now shows `F8`. If you hold `Shift` or `Alt` while you press the key, the modifier is
   saved together with it.
4. Close the settings. From now on, `F8` opens the multitrack you last selected in the
   [track editor](multitrack.md#track-editor), and pressing it again returns to the main track.

The same steps change any other key. To return every key to its default, press **Reset all keybinds** on the
same tab.

!!! note "Choosing your own keys"
    The game uses 17 letters to place tiles, both with and without `Shift`: `a b c d e h j m n q s t v w x y z`.
    If you bind one of these letters, that key no longer places a tile. Choose a key that nothing else uses.

## Editor keys

| Key | When | Action |
|-----|------|--------|
| `Alt+E` | anywhere | Open or close the settings. On a Mac, this is `Option+E`. In 1.0.0-a11, the version for game version 2.9.8, it is `Ctrl+E`. |
| `W` `A` `S` `D` | no tile selected | Move the camera |
| `1`–`9` | tile selected | Switch to that event in the palette. Press the digit again to add the event. |
| `Enter` | tile selected | Add the current event |
| `[` / `]` | editor | Previous / next event category. With `Shift`: the first / last category. |
| `Alt+Backspace` | tile selected | Delete every event on the selected tiles |
| `,` | editor | Switch back to the tool you used before |
| `.` / `Shift+.` | editor | Use the saved tool / save the current tool |
| `Alt+M` | editor | Switch between Edit and Play mode |
| `Alt+H` | editor | Turn hitsounds on or off |
| `-` / `=` | editor | Zoom the timeline out / in |
| `Shift+K` | editor | Quick chart mode |
| `Shift+F` | editor | [Hz tool](hz-tool.md) |
| `Shift+U` | editor | [Chart helper](audio.md#chart-helper) |
| `Esc` | window open | Close the focused Sapphire window |

## Quick chart keys

These keys work while quick chart mode is on.

| Key | Action |
|-----|--------|
| `I` | Twirl |
| `O` | Set speed |
| `[` / `]` | Halve / double the tile's speed |
| `Shift+P` | Pause |
| `Shift+L` | Tile location |
| `Shift+R` | Move tile |
| `Shift+O` | Hold |
| `Shift+I` | Hold with extra hits |
| `U` | Edit the tile's event |
| `Shift+G` | New angle pad |

[Quick chart and angle pad](quick-chart.md) explains each one.

## Toolbar digit keys

The digit keys can also choose toolbar tools while no tile is selected. This is off by default, so that a
stray key cannot change your tool. To use it, turn off **Remove toolbar shortcuts** in the settings.

## Prism window keys

| Key | Action |
|-----|--------|
| `Alt+P` | The settings of every installed Prism mod |
| `Alt+D` | The debug window |

## Keys without a default

The [experimental tools](experimental.md) and **Multitrack: edit as track / back** have no key by default. Set
them on the **Keybinds** tab in the same way as any other key.
