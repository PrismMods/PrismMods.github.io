# Audio window

The Audio window analyses the level's song. It finds the tempo and the offset, plays a metronome to check
them, helps you place tiles on the sounds of the song, and stores tempo changes as a tempo map.

Open the window with the **Audio** button beside the song offset in the level settings. Until the song is
analysed, the window has only one button: press **Analyse** to read the song. A percentage shows the progress,
and you can keep working while it runs.

**Re-analyse** runs the analysis again. **Advanced +** has settings for songs that give a poor result.

## Example: Set the BPM and offset of a new level

1. Open a new level, and choose its song in the level settings.
2. Press **Audio** beside the song offset. The Audio window opens.
3. Press **Analyse**. A percentage counts up. When it finishes, the window shows the waveform and the song's
   tempo, with how sure the analysis is.
4. Press **Seed**. The level's BPM and offset change to the values the analysis found. The beat grid lines on
   the waveform now sit on the beats of the song.
5. Press **Click**. A metronome plays with the song. If the clicks match the music, the BPM and offset are
   right.
6. If the clicks are steadily early or late, press **Suggest offset** to correct the offset, and listen again.

## Waveform and playhead

Drag on the waveform to move the playhead, and press ▶ to play from there. This playback is separate from the
editor's and does not affect it.

- The lines are the level's **beat grid**, worked out from its BPM and offset. Bar lines are brighter. If the
  lines sit on the beats of the song, the offset is right.
- The strip along the top marks every **onset**: the start of a sound. Taller marks are stronger sounds.
- Scroll to zoom. To pan, hold `Shift` and scroll, or drag with the right or middle mouse button. **Fit** shows
  the whole song.
- **Music** and **Click** set the two volumes.

## Tempo line

The line below the waveform is the song's tempo over time. It is dim where the tempo is unclear or changing.

The readout shows one tempo for the song and how sure the analysis is: **confident**, **steady** or
**unsure**. It also shows the level's pitch. Nothing changes in the level until you press a button:

- **Use** writes the tempo as the level's BPM. The buttons beside it (`÷4`, `÷2`, `×2`, `×4`, `÷1.5`, `×1.5`)
  write a multiple of it, because a song can be read at half or double speed. These buttons do not work while
  the tempo is unsure.
- **Seed** writes both the BPM and the offset. Use it for a new level.

## Metronome

**Click** plays a metronome on the level's BPM and offset. If the clicks match the music, both values are
right. The first beat of each bar is accented. The clicks follow changes in the song's tempo.

## Suggest offset

On a level without an offset, **Suggest offset** writes the time of the first sound in the song.

On a level that has an offset, it corrects that offset. It compares the nearest onset with a beat grid
measured from the sounds around the current offset.

## Chart helper

Press **Helper**, or `Shift+U`. The chart helper compares the chart with the song's onsets, starting from the
selected tile.

- **Next tile** shows the angle that puts the next tile on the next onset, both exact and rounded to a common
  beat. **Place** adds that tile.
- **Onsets after this tile** lists the next sounds with their distance, angle and note. Click one to aim at it
  instead.
- **Mischart check** finds tiles that are off their onsets. Set **Tolerance (ms)** (5 by default), and press
  **Check chart**. A run of tiles that are all off points to a wrong BPM or offset; a single tile points to its
  own angle. Click a result to go to the tile. The check does not change the level.

The helper cannot give an angle right after a midspin, or with three or more planets.

### Example: Place the next tile on the next sound

1. Select the last tile you have charted.
2. Press `Shift+U`. The chart helper opens, and **Next tile** shows an angle.
3. Press **Place**. A new tile is added after the selected tile, at the angle that lands on the next onset.
4. Repeat steps 2 and 3 to follow the song tile by tile.

## Tempo map

A tempo map stores the song's tempo as a list of points, saved in the level. Use it for songs that change
speed. Press **Tempo** to open its window.

### Build a tempo map

- **From audio** uses the tempo line. Analyse the song first.
- **From chart** uses the tempo changes already in the chart.
- **+ Add point** adds points by hand. You can also click the tempo line in the Audio window.

Drag a point on the line to move it. Hold `Shift` to change only the BPM, or `Alt` to change only the time.
Right-click a point to delete it, or to change its shape: **Jump**, **Linear**, **Ease in** or **Ease out**.

### Apply a tempo map

**Apply to selection** or **Apply to whole chart** changes the speed of the tiles to fit the map. Each tile
keeps its length in beats, so the rhythm stays the same. The change is one undo step.

### Add a gradual tempo change

To make a gradual slow-down (*rit.*) or speed-up (*accel.*), select the tiles, set **From → To BPM** and a
shape, and press **Add ramp**. The chart after the ramp stays at the new tempo. Turn on
**then back to old tempo** to return to the earlier tempo after the ramp.

With a tempo map in the level, the metronome, the chart analysis and the
[angle readout](playback.md#angle-readout) follow it. **Tempo map** in the settings (`Alt+E` → **Features**)
turns the feature off.

## Chart analysis

**Chart** lists every speed change in the level, and sorts each one into one of three kinds.

| Kind | Meaning |
|------|---------|
| **subdivision** | The speed changes by a power of two, such as ×2. The tempo stays the same. |
| **magic shape** | The speed makes up for an unusual angle. The tempo stays the same. |
| **tempo change** | The tempo really changes. A gradual change is one row, such as `rit 200 → 160 · 12 tiles`. |

Each row is compared with the tempo of the song. **Showing: to check** leaves only the rows where the two
disagree.
