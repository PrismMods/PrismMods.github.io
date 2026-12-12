# Key viewer

The key viewer shows your key presses on screen. Each key can send up rain while you hold it, and cells can show your keys per second and total presses.

There are two panels, **hand** and **foot**. Each has its own presets. The **Key Viewer** switch at the top turns both off.

| Panel | Built-in presets | On by default |
|-------|------------------|---------------|
| Hand | 10K, 12K, 16K | yes (12K) |
| Foot | 2K, 4K, 8K, 16K | no |

## Editing a preset

A preset is made of rows, and each row is made of cells. The top row sets the width of the panel, and the rows below stretch to match.

- **Cells**: a key, or a **KPS** or **Total** counter. Each cell can have its own label and width.
- **Rows**: height, rain on or off, and rain colour.
- **Shape**: key width, corner radius, border width and the gap between cells.
- **Colours**: background, border, label and count, set separately for idle and pressed keys.
- **Text**: label and count sizes. If you turn one off, the other fills the cell.
- **Placement**: position on screen and scale.

## Rain

A bar rises from the key for as long as you hold it.

- **Speed**: how fast the rain rises.
- **Fade start** and **track length**: where the rain starts to fade and where it ends.
- **Width step**: how much narrower the rain gets on each lower row.
- **Shadow**: a soft glow around the rain, with its own colour.

## Ghost keys

A ghost key sends up rain but has no cell. It does not count as input and never hits a tile. Assign ghost keys to slots in the top row. Their rain is yellow unless you change it.

## Counts

Each key counts its presses. **Total** adds up the preset's keys, and **KPS** counts the presses in the last second.

With **Persist counts** on (the default), counts are saved to `keycounts.txt` in the mod folder. **Reset counters for this preset** sets them to zero.

## DM Note presets

Topaz can read and write [DM Note](https://github.com/DmNote-App/DmNote) `preset.json` files.

- **Import**: put the file in the `DmNote` folder inside the Topaz folder. It then appears under **DM Note presets** on the Key Viewer tab. Import it as a hand or foot preset, and Topaz switches to it.
- **Export**: open a preset and press **Export to DM Note**.

!!! note "What changes on import"
    DM Note lets you place and style each key freely. Topaz uses rows and one style per preset. Topaz sorts the keys into rows by height, and uses the first key's colours, border and sizes for the whole preset. The KPS and Total cells are kept. Average and maximum KPS are not.
