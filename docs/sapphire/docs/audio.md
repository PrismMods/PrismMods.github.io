# Audio Window

The Audio window finds the song's tempo and offset, checks them with a metronome, helps you place tiles on sounds
and stores tempo changes. Open it with **Audio** beside the song offset in the level settings, then press
**Analyse**. **Advanced +** has settings for songs that give poor results.

## Set the BPM and Offset

![The Audio window after an analysis, with the waveform and the tempo](assets/audio-window.webp)

1. **Re-analyse**: analyses the song again. Before the first analysis, the button is **Analyse**.
2. **Click**: turns on the metronome.
3. **Suggest offset**: corrects the offset.
4. **Use**: writes the tempo as the BPM of the level.
5. **Seed**: writes the BPM and the offset.
6. **Chart**: opens the chart analysis.
7. **Helper**: opens the chart helper.
8. **Tempo**: opens the tempo map.

To set the BPM and offset of a level:

1. Choose the level's song, and press **Audio**.
2. Press **Analyse**.
   The waveform and tempo appear.
3. Press **Seed**.
   The level's BPM and offset change.
4. Press **Click**.
   A metronome plays with the song.
5. If the clicks are early or late, press **Suggest offset** and listen again.

**Use** writes only the BPM. The buttons beside it (`÷4`, `÷2`, `×2`, `×4`, `÷1.5`, `×1.5`) write a multiple, for
a song read at half or double speed. They do not work while the tempo is **unsure**. On a level without an offset,
**Suggest offset** writes the time of the first sound.

## Waveform

Drag on the waveform to move the playhead, and press ▶ to play. Vertical lines are the level's beat grid: if they
sit on the beats, the offset is right. The top strip marks every **onset** (the start of a sound). The line below
is the tempo over time, dim where unclear.

Scroll to zoom; `Shift`-scroll or right-drag to pan; **Fit** shows the whole song. **Music** and **Click** set the
volumes.

## Chart Helper

Press **Helper**, or `Shift+U`. It compares the chart with the onsets from the selected tile.

| Part | Purpose |
|------|--------------|
| **Next tile** | The angle that reaches the next onset; **Place** adds the tile |
| **Onsets after this tile** | The next sounds; click one to aim at it |
| **Mischart check** | **Check chart** finds tiles off their onsets by more than **Tolerance (ms)** (default 5) |

Several tiles off together point to a wrong BPM or offset; one tile, to its angle. The helper gives no angle
after a midspin or with three or more planets.

## Tempo Map

A tempo map is a list of tempo points saved in the level, for songs that change speed. Press **Tempo**.

| Task | Action |
|----|---------|
| Build it from the song | **From audio** |
| Build it from the chart | **From chart** |
| Add a point | **+ Add point**, or click the tempo line |
| Move a point | Drag it (`Shift`: BPM only; `Alt`: time only) |
| Delete or shape a point | Right-click it: **Jump**, **Linear**, **Ease in**, **Ease out** |
| Retime tiles to the map | **Apply to selection** or **Apply to whole chart**; beats stay the same |
| Add a *rit.* or *accel.* | Select tiles, set **From → To BPM** and a shape, press **Add ramp** |

**then back to old tempo** returns to the earlier tempo after a ramp. The metronome, chart analysis and
[angle readout](playback.md#angle-readout) follow the map. **Tempo map** (**Features** page) turns it off.

## Chart Analysis

**Chart** lists every speed change and compares it with the song's tempo.

| Kind | Meaning |
|------|---------|
| **subdivision** | A power of two, such as ×2; the tempo is the same |
| **magic shape** | Makes up for an unusual angle; the tempo is the same |
| **tempo change** | The tempo changes |

**Showing: to check** lists only disagreements.
