# Hz tool

The Hz tool charts by **frequency**. You choose a pitch, and it works out the tile angle and the speed. Open it with `Shift+F` or from the toolbar.

A tile with an angle of A° lasts `A/180` beats. At B BPM:

```
hits per minute  H = 180 × B / A
hits per second  F = H / 60          (Hz)
tile angle       A = 3 × B / F
```

For example, a 20 Hz buzz at 175 BPM needs `3 × 175 / 20` = **26.25°** per tile.

## Frequency, angle and BPM

**Frequency (Hz)**, **Tile angle** and **Shape BPM** depend on each other. If you change one, another has to follow. The padlock on a row holds that value. With nothing locked, **Shape BPM** changes.

- **Shape BPM** is the tempo the run has to play at. The tool works it out for you.
- **Base BPM** is the tempo the chart already has at the selected tile. It follows your selection until you type a value or close its padlock.
- **SetSpeed** shows the multiplier between the two.
- **Hits / minute** is the frequency times 60.

**Write SetSpeed for this BPM** is on by default. It puts the speed change on the selected tile and restores the old speed on the last tile of the run. If the BPM already matches, no event is added.

## Length

**Duration (beats)** is always exact. The number of tiles has to be whole, so the pitch can be slightly off. **Actual Hz** shows the pitch you get, with the error in cents. A semitone is 100 cents, and errors over 5 cents are highlighted.

**Exact pitch (pad with a pause)** makes both exact. The run stops a little early and a Pause event fills the rest.

## Circles

Turn on **Full circle** to close the run into a loop.

- **Sides** is the number of tiles in one lap. It sets the angle.
- **Laps** repeats the same loop. With **Separate circles** on, each lap is moved by **Offset X / Y**, so the laps don't lie on top of each other.
- **Perfect circles** is on by default and only allows whole laps. Turn it off to let the run stop partway round. The pitch is then closer, and the shape ends as an arc.
- **Suggest sides & laps** finds the most accurate pair for your duration. Longer durations give better matches.

## Notes and tuning

Click a key on the note keyboard to set the frequency to that note. `−` and `+` change the octave, and a wider window shows more octaves.

**Tuning +** opens the tuning settings. The default is normal concert tuning: 12 steps per octave with A4 at 440 Hz. **EDO (steps / octave)** takes 1 to 72. With a value other than 12, the piano becomes a row of equal steps, labelled like `7\19`.

## Placing the run

**Place** adds the run after the selected tile as one undo step. A preview of the tiles is drawn while the window is open.

**To angle pad** sends the run to the [angle pad](quick-chart.md#angle-pad) as text, for example `(26.25)*16`, so you can change it first.
