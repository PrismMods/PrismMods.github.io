# Hz Tool

The Hz tool charts by **frequency**: you choose a pitch, and it works out the tile angle and speed. Use it for
buzzes and fast runs that sound like a note. Open it with `Shift+F` or from the toolbar.

For a tile of A° at B BPM, the frequency is `F = 3 × B / A` Hz. A 20 Hz buzz at 175 BPM needs 26.25° per tile.

## Frequency, Angle and BPM

![The Hz tool with 20 Hz at a locked shape BPM of 175, and the preview of the run beside it](assets/hz-tool.webp)

1. **Frequency (Hz)**: the pitch.
2. **Actual Hz**: the pitch that the run has.
3. **Tile angle**: the angle of each tile.
4. **Shape BPM**: the tempo of the run.
5. **Base BPM**: the tempo of the chart at the selected tile.
6. **Duration (beats)**: the length of the run.
7. **Place**: adds the run.

**Frequency (Hz)**, **Tile angle** and **Shape BPM** depend on each other. The padlock of a row holds its value;
with no row locked, **Shape BPM** changes.

| Row | Meaning |
|-----|---------|
| **Shape BPM** | The tempo at which the run must play |
| **Base BPM** | The chart's tempo at the selected tile; follows the selection until you type or lock it |
| **SetSpeed** | The multiplier between the two tempos |
| **Hits / minute** | The frequency × 60 |

**Write SetSpeed for this BPM** (on by default) sets the speed on the selected tile and restores it on the last
tile of the run.

## Duration and Pitch Accuracy

**Duration (beats)** is exact. The tile count is a whole number, so the pitch can be slightly off: **Actual Hz**
shows it, with the error in cents (100 per semitone; over 5 is highlighted). **Exact pitch (pad with a pause)**
makes both exact: the run stops early, and a Pause fills the rest.

## Circle Options

**Full circle** closes the run into a loop.

| Setting | Purpose |
|---------|--------------|
| **Sides** | Tiles in one lap |
| **Laps** | Repeats the loop |
| **Separate circles** | Moves each lap by **Offset X / Y** |
| **Perfect circles** | Allows only whole laps (on by default); off, the pitch is closer and the shape can end as an arc |
| **Suggest sides & laps** | Finds the most accurate pair for the duration |

## Note Keyboard and Tuning

Click a note to set the frequency; `−` and `+` change the octave. **Tuning +** sets **EDO (steps / octave)**, 1
to 72, and the reference pitch. The default is 12 steps with A4 at 440 Hz.

## Place the Run

**Place** adds the previewed run after the selected tile. **To angle pad** sends it to the
[angle pad](quick-chart.md#angle-pad) as text, for example `(26.25)*16`.
