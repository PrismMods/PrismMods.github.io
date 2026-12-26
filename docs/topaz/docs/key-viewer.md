# Key Viewer

The **key viewer** shows your key presses on the screen. A key can send up **rain**, a bar that rises for as long as you
hold the key, and extra cells can show your keys per second and your total presses.

There is one key viewer for the **hand** keys and one for the **foot** keys. Each uses a **preset**: a saved layout of
keys with its colors and sizes. The settings are on the **Key Viewer** page, whose switch shows or hides both.

| Key viewer | Built-in presets | Default |
|------------|------------------|---------|
| **Key Viewer (Hand)** | **10k**, **12k**, **16k** | on, with **12k** |
| **Key Viewer (Foot)** | **2k**, **4k**, **8k**, **16k** | off |

- **Preset** chooses the preset in use.
- **Edit hand preset** and **Edit foot preset** open it. See [Edit a Preset](#edit-a-preset).
- **Add hand preset** and **Add foot preset** create a preset and select it.

The **Display** section applies to both key viewers: whether they hide in the level editor (default on) and in the main
menu (default off), their **Font**, and the weight of the labels and counts. See [Fonts](fonts.md).

## Edit a Preset

A preset consists of **rows**, and a row consists of **cells**. A cell is a key, or a **KPS** or **Total** counter. The
top row sets the width of the key viewer, and the rows below stretch to match it.

![The page of a hand preset, with six numbered parts](assets/preset.webp)

1. **Rebind mode**: while it is on, a click on a key waits for the new key.
2. The arrow opens the settings of the row: its height, its rain and **Delete this row**.
3. A key. Click it for its settings, right-click it to change or delete it, or drag it along its row.
4. **Add key** adds a **Key**, a **KPS** cell or a **Total** cell.
5. A counter cell.
6. **Add row** adds an empty row.

The settings of a key are:

| Setting | Purpose |
|---------|--------------|
| **Bound key** | The key on your keyboard. |
| **Display text** | The text on the key. Leave it empty to show the name of the key. |
| **Width** | 0.25 to 4 times the normal key width. |
| **Font size (0 = preset)** | The size of the text. `0` uses the size of the preset. |
| **Row** | Moves the key to another row. |

Below the keys, the page of a preset has these sections:

- **Size and position**: **Key width**, **Gap** between the keys, **Horizontal position**, **Vertical position** and
  **Scale**.
- **Style**: **Background**, **Border**, **Label Text**, **Count Text**, [**Key Rain**](#rain) and
  [**Ghost Keys**](#ghost-keys). The switch shows or hides each part, and the arrow opens its settings. Colors come in
  pairs, **Released** and **Pressed**. When you turn off the label or the count, the other one fills the key.
- **Preset**: **Export to DM Note**, **Delete this preset** and the [press counts](#press-counts).

### Example: Change Which Key a Cell Shows

1. On the **Key Viewer** page, click the arrow next to **Edit hand preset**.
2. Right-click the key that you want to change, and choose **Change key**.
   The cell shows `…` while it waits.
3. Press the new key on your keyboard.
   The cell shows the new key.

## Rain

The **Key Rain** switch of a preset turns rain on for the whole preset, and **Show rain** turns it on for one row. Each row
has its own **Rain color** and **Rain width**; a width of `0` follows **Width step**. The arrow next to **Key Rain** opens
the settings that all rows share:

| Section | Setting | Purpose | Range |
|---------|---------|--------------|-------|
| **Track** | **Track length** | How far the rain rises. | 50 to 1000 |
| | **Fade start** | How far along the track the rain begins to fade. | 0 to 1000 |
| | **Speed** | | 50 to 2000 px/s |
| **Shape** | **Width step** | How much narrower the rain is for each row below the top one. | 0 to 30 |
| | **Corner radius** | | 0 to 20 |
| **Shadow** | **Size**, **Color** | A soft shadow around the rain. | 0 to 40 |
| **Glow** | **Size**, **Tint** | A glow around the rain. The tint multiplies the rain color, so white glows in the color of each key. | 0 to 60 |

## Ghost Keys

A **ghost key** is a key without a cell of its own: it sends up rain above a key of the top row, and it does not count as
input. Ghost keys are available in hand presets.

!!! warning "Turn on the key limiter"
    Topaz can keep a ghost key from the game only while the [key limiter](input.md#key-limiter) is on. With the key
    limiter off, a ghost key also hits tiles.

1. In the **Style** section of the preset, turn on **Ghost Keys** and click its arrow.
   The **Slots** section shows one button for each key of the top row. An empty slot shows **None**.
2. Click a slot, then press the key that you want as its ghost key.
   The button shows the key.
3. To clear a slot, click its button again.

The rain of ghost keys is yellow unless you turn on **Custom rain color**.

## Press Counts

Each key counts its presses. A **Total** cell adds up the presses of all keys in the preset, and a **KPS** cell counts the
presses of the last second.

With **Persist counts** on (the default), a preset keeps its counts between sessions, in `keycounts.txt` in the
[Topaz folder](install.md#files-and-folders). **Reset counters** sets the counts of **every** preset to zero, after you
confirm.

## DM Note Presets

Topaz reads and writes the `preset.json` files of [DM Note](https://github.com/DmNote-App/DmNote), another key viewer.

To import a DM Note preset:

1. On the **Key Viewer** page, click the arrow next to **DM Note presets**.
2. Click **Open folder** next to **DM Note folder**.
   The `DmNote` folder opens in File Explorer or Finder.
3. Move your `preset.json` file into that folder.
4. In the game, click **Rescan** next to **Rescan folder**.
   The file appears in the list.
5. Click **To hand** or **To foot**.
   The key viewer switches to the imported preset.

To export a preset, open it and click **Export** next to **Export to DM Note**. The file is saved in the same folder.

!!! note "What changes on import"
    DM Note places and styles each key separately, while Topaz uses rows and one style for each preset. Topaz sorts the
    keys into rows by their height, and applies the colors, border and sizes of the first key to the whole preset. KPS
    and Total cells are kept; average and maximum KPS are not.
