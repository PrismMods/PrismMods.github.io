# Audio window

Open the window with the **Audio** button beside the song offset in the level settings. Press **Analyse** to read the song. A percentage shows the progress, and you can keep working meanwhile. Until then the window only has that button.

**Re-analyse** runs it again. **Advanced +** has settings for songs that give a poor result.

## Waveform

Drag on the waveform to move the playhead, and press ▶ to play from there. This has its own playback and doesn't affect the editor's.

- The lines are the level's **beat grid**, from its BPM and offset. Bar lines are brighter. If the lines sit on the beats of the song, the offset is right.
- The strip along the top marks every **onset**, the start of a sound. Taller marks are stronger.
- Scroll to zoom. Hold `Shift` and scroll, or drag with the right or middle button, to pan. **Fit** shows the whole song.
- **Music** and **Click** set the two volumes.

## Tempo

The line below the waveform is the song's tempo over time. It is dim where the tempo is unclear or changing.

The readout shows one tempo for the song, and how sure the analysis is: **confident**, **steady** or **unsure**. It also shows the level's pitch. Nothing changes in the level until you press a button:

- **Use** writes the tempo as the level's BPM. The buttons beside it (`÷4`, `÷2`, `×2`, `×4`, `÷1.5`, `×1.5`) write a multiple, since a song can be read at half or double speed. They don't work while the tempo is unsure.
- **Seed** writes both BPM and offset. Use it for a new level.

## Metronome

**Click** plays a metronome on the level's BPM and offset. If the clicks match the music, both are right. The first beat of each bar is accented. The clicks follow changes in the song's tempo.

## Suggest offset

On a level without an offset, **Suggest offset** writes the time of the first sound in the song.

On a level that has one, it corrects it. It compares the nearest onset with a beat grid measured from the sounds around the current offset.

## Chart helper

Press **Helper** or `Shift+U`. The chart helper compares the chart with the song's onsets, starting from the selected tile.

- **Next tile** shows the angle that puts the next tile on the next onset, both exact and snapped to a common beat. **Place** adds the tile.
- **Onsets after this tile** lists the next sounds with their distance, angle and note. Click one to aim at it instead.
- **Mischart check** finds tiles that are off their onsets. Set **Tolerance (ms)** (5 by default) and press **Check chart**. A run of tiles that is off points to the BPM or offset. A single tile points to its angle. Click a result to go to the tile. The check doesn't change the level.

The helper can't give an angle right after a midspin or with three or more planets.

## Tempo map

A tempo map stores the song's tempo as a list of points, saved in the level. Use it for songs that change speed. Press **Tempo** to open its window.

### Building it

- **From audio** uses the tempo line. Analyse the song first.
- **From chart** uses the tempo changes already in the chart.
- **+ Add point** adds points by hand. You can also click the tempo line in the Audio window.

Drag a point on the line to move it. Hold `Shift` to change only the BPM, or `Alt` to change only the time. Right-click a point to delete it or change its shape: **Jump**, **Linear**, **Ease in** or **Ease out**.

### Applying it

**Apply to selection** or **Apply to whole chart** changes the speed of the tiles to fit the map. Each tile keeps its length in beats, so the rhythm stays the same. It is one undo step.

### Gradual changes

To make a rit or an accel, select the tiles, set **From → To BPM** and a shape, then press **Add ramp**. The chart after it stays at the new tempo. Turn on **then back to old tempo** to return to the earlier one.

With a map in the level, the metronome, the chart analysis and the [angle readout](playback.md#angle-readout) follow it. **Tempo map** in `Ctrl+E` → **Features** turns the feature off.

## Chart analysis

**Chart** lists every speed change in the level and sorts it into one of three kinds.

| Kind | Meaning |
|------|---------|
| **subdivision** | The speed changes by a power of two, such as ×2. The tempo is the same. |
| **magic shape** | The speed makes up for an unusual angle. The tempo is the same. |
| **tempo change** | The tempo really changes. A gradual change is one row, such as `rit 200 → 160 · 12 tiles`. |

Each row is compared with the tempo of the song. **Showing: to check** leaves only the rows where the two disagree.
