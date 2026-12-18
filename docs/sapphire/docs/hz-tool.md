# Hz tool

The Hz tool charts by **frequency**: you choose a pitch, and the tool works out the tile angle and the speed
that produce it. Use it for buzzes and fast runs that should sound like a note. Open it with `Shift+F`, or
from the toolbar.

## How frequency relates to angle and BPM

A tile with an angle of A° lasts `A/180` beats. At a tempo of B BPM, the numbers are related as follows:

```text
hits per minute  H = 180 × B / A
hits per second  F = H / 60          (Hz)
tile angle       A = 3 × B / F
```

For example, a 20 Hz buzz at 175 BPM needs `3 × 175 / 20` = **26.25°** per tile.

## Linked rows and padlock

**Frequency (Hz)**, **Tile angle** and **Shape BPM** depend on each other: when you change one, another must
change with it. The padlock on a row holds that row's value. Only one row can be locked at a time. With no row
locked, **Shape BPM** is the value that changes.

- **Shape BPM** is the tempo at which the run must play. The tool works it out for you.
- **Base BPM** is the tempo the chart already has at the selected tile. It follows your selection until you
  type a value or close its padlock.
- **SetSpeed** shows the multiplier between the two tempos.
- **Hits / minute** is the frequency multiplied by 60.

**Write SetSpeed for this BPM** is on by default. It puts the speed change on the selected tile and restores
the previous speed on the last tile of the run. If the two tempos are already equal, no event is added.

## Duration and pitch accuracy

**Duration (beats)** is always exact. The number of tiles must be a whole number, so the pitch can be
slightly off. **Actual Hz** shows the pitch you get, with the error in cents. A semitone is 100 cents, and an
error over 5 cents is highlighted.

**Exact pitch (pad with a pause)** makes both the length and the pitch exact: the run stops slightly early,
and a Pause event fills the rest.

## Example: Add a 20 Hz buzz for 4 beats

This example reproduces the calculation above in a level whose tempo is 175 BPM.

1. Select the tile where the buzz should start, and press `Shift+F`. The Hz tool opens, and **Base BPM** shows
   `175`.
2. Type `175` in **Shape BPM** and close its padlock, so that the run keeps the level's tempo.
3. Type `20` in **Frequency (Hz)**. **Tile angle** changes to `26.25`.
4. Type `4` in **Duration (beats)**. A preview of the run appears after the selected tile, and **Actual Hz**
   shows the pitch the whole number of tiles produces, with its error in cents.
5. Press **Place**. The run is added after the selected tile as one undo step. Because the shape and the base
   tempo are equal, no SetSpeed is added.

If the error in **Actual Hz** is highlighted and the pitch matters, turn on **Exact pitch (pad with a pause)**
before you press **Place**.

## Circle options

Turn on **Full circle** to close the run into a loop.

- **Sides** is the number of tiles in one lap. It sets the angle.
- **Laps** repeats the same loop. With **Separate circles** on, each lap is moved by **Offset X / Y**, so that
  the laps do not lie on top of each other.
- **Perfect circles** is on by default and allows only whole laps. Turn it off to let the run stop partway
  round. The pitch is then closer, and the shape ends as an arc.
- **Suggest sides & laps** finds the most accurate pair for your duration. Longer durations give better
  matches.

## Note keyboard and tuning

Click a key on the note keyboard to set the frequency to that note. `−` and `+` change the octave, and a wider
window shows more octaves.

**Tuning +** opens the tuning settings. The default is standard concert tuning: 12 steps per octave, with A4 at
440 Hz. **EDO (steps / octave)** accepts 1 to 72. With a value other than 12, the keyboard becomes a row of
equal steps, labelled like `7\19`.

## Place the run

**Place** adds the run after the selected tile as one undo step. A preview of the tiles is drawn while the
window is open.

**To angle pad** sends the run to the [angle pad](quick-chart.md#angle-pad) as text, for example
`(26.25)*16`, so that you can change it before you place it.
