# Key viewer

The **key viewer** shows your key presses on screen. Each key can send up **rain**, a bar that rises while
you hold the key, and extra cells can show your keys per second and your total presses.

There are two key viewers: one for the **hand** keys and one for the **foot** keys. Each has its own
**presets**: saved layouts of keys, with their colours and sizes. The settings are on the **Key Viewer**
page: press `Alt+T` (on a Mac, `Option+T`), click **Settings**, then click **Key Viewer** in the list on
the left. The **Key Viewer** switch at the top of the page shows or hides both key viewers.

| Key viewer | Built-in presets | On by default |
|------------|------------------|---------------|
| **Hand** | **10k**, **12k**, **16k** | yes, with **12k** |
| **Foot** | **2k**, **4k**, **8k**, **16k** | no |

## Choosing a preset

The **Hand** and **Foot** sections of the page each have:

- **Enabled**: shows or hides that key viewer.
- **Preset**: the preset in use.
- **Edit hand preset** or **Edit foot preset**: opens the preset in use. See
  [Editing a preset](#editing-a-preset).
- **Add hand preset** or **Add foot preset**: click **Add** to create a new preset, which becomes the
  preset in use.

The **Display** section applies to both key viewers:

- **Hide in level editor** (on by default) and **Hide in main menu** (off by default).
- **Font**, **Label weight** and **Count weight**: the font of the keys and how bold their label and
  count are. See [Fonts](fonts.md).

### Example: use the 16-key hand layout and turn on the foot keys

1. Open the **Key Viewer** page.
2. In the **Hand** section, click the menu next to **Preset** and choose **16k**.
   The hand key viewer on screen changes to 16 keys.
3. In the **Foot** section, click the **Enabled** switch.
   The foot key viewer appears, with the **2k** preset.
4. Next to **Preset** in the **Foot** section, choose **4k**.
   The foot key viewer shows four keys.

## Editing a preset

A preset is made of **rows**, and each row is made of **cells**. A cell is a key, or a **KPS** or
**Total** counter. The top row sets the width of the key viewer, and the rows below stretch to match.

The page of a preset has these sections:

- **Name**: the name of the preset.
- **Keys**: one strip of cells per row.
    - Click a cell to open its settings: **Bound key**, **Display text**, **Width**,
      **Font size (0 = preset)** and **Row**, and the **Delete this key** button.
    - Right-click a cell and choose **Change key** or **Delete this key**.
    - Drag a cell to move it along its row.
    - Click **+** at the end of a strip to add a **Key**, a **KPS** cell or a **Total** cell.
    - With **Rebind mode** on, clicking a cell waits for the new key at once.
    - The arrow next to **Row 1**, **Row 2** and so on opens the row's **Height**, **Show rain**,
      **Rain width (0 = auto)** and **Rain color**, and the **Delete this row** button.
    - **Add row** adds an empty row.
- **Size and position**: **Key width**, **Gap** (the space between cells), **X**, **Y** and **Scale**.
- **Style**: each part has a switch to show or hide it and an arrow to its settings.
    - **Background** and **Border**: a **Released** colour and a **Pressed** colour. **Border** also has
      **Radius** (the roundness of the corners) and **Width**.
    - **Label Text** and **Count Text**: **Font size** and the **Released** and **Pressed** colours. If
      you turn one of them off, the other fills the cell.
    - **Key Rain**: see [Rain](#rain).
    - **Ghost Keys**: hand presets only. See [Ghost keys](#ghost-keys).
- **Preset**: **Persist counts**, **Export to DM Note**, **Reset counters** and, when there is more than
  one preset, **Delete this preset**.

### Example: change which key a cell shows

1. Open the **Key Viewer** page and click the arrow next to **Edit hand preset**.
2. In the **Keys** section, right-click the cell you want to change.
   A menu opens.
3. Choose **Change key**.
   The cell shows `…` while it waits for a key.
4. Press the new key on your keyboard.
   The cell shows the new key, and the key viewer on screen lights that cell when you press the key.

## Rain

Rain is a bar that rises from a key for as long as you hold it. The **Key Rain** switch turns it on or off
for the preset, and **Show rain** turns it on or off for one row. Each row has its own **Rain color**.

- **Track**: **Track length** (how far the rain rises), **Fade start** (where it starts to fade) and
  **Speed (px/sec)**.
- **Shape**: **Width step** (how much narrower the rain gets on each lower row) and **Corner radius**.
- **Shadow**: a soft shadow around the rain, with **Size** and **Color**.
- **Glow**: a glow around the rain, with **Size** and **Tint**. The tint multiplies the rain colour, so a
  white tint glows in each key's own colour.

## Ghost keys

A **ghost key** sends up rain above a key slot of the top row but has no cell of its own. It does not
count as input. To keep ghost keys from hitting tiles, the [key limiter](input.md#key-limiter) must be on;
with the key limiter off, a ghost key sends up rain and also hits tiles.

1. In the **Style** section of a hand preset, turn on **Ghost Keys** and click its arrow.
   The **Slots** section shows one button per key of the top row, each marked **None**.
2. Click a slot's button, then press the key that should be its ghost key.
   The button shows the key.
3. To clear a slot, click its button again.

Ghost-key rain is yellow unless you turn on **Custom rain color** in the **Color** section and choose
another **Rain color**.

## Counts

Each key counts its presses. A **Total** cell adds up the presses of the preset's keys, and a **KPS** cell
counts the presses in the last second.

With **Persist counts** on (the default), counts are saved to `keycounts.txt` in the `Topaz` folder and
kept between sessions. **Persist counts** is set per preset. **Reset counters** sets every count to
zero, in every preset; it asks **Sure?**, and you click it again to confirm.

## DM Note presets

Topaz can read and write the `preset.json` files of [DM Note](https://github.com/DmNote-App/DmNote),
another key viewer.

### Example: import a DM Note preset

1. Open the **Key Viewer** page and click the arrow next to **DM Note presets**.
2. Click **Open** next to **Open DM Note folder**.
   The `DmNote` folder inside the `Topaz` folder opens in File Explorer or Finder.
3. Move your DM Note `preset.json` file into that folder.
4. Back in the game, click **Rescan** next to **Rescan folder**.
   The file appears in the list, with a **To hand** and a **To foot** button.
5. Click **To hand**.
   The page shows **Imported and in use:** with the preset's name, and the hand key viewer switches to
   the imported preset.

To export a preset, open it and click **Export** next to **Export to DM Note**. Topaz writes the file to
the `DmNote` folder and shows its name.

!!! note "What changes on import"
    DM Note lets you place and style each key freely. Topaz uses rows and one style per preset. Topaz
    sorts the keys into rows by height, and uses the first key's colours, border and sizes for the whole
    preset. The KPS and Total cells are kept. Average and maximum KPS are not.
