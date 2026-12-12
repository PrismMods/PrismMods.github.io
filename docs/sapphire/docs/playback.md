# Edit and Play mode

The editor is always in one of two modes. Switch with `Alt+M` or the first chip above the right end of the timeline. The chip shows a pencil in Edit mode and two planets in Play mode.

## Edit mode

Use this for charting. The game's difficulty, no-fail and autoplay icons and the hit error meter are hidden, and so are the overlays and key viewers of Prism mods.

Autoplay turns on when you start a playtest. To play it yourself, turn off **Autoplay in edit mode** in `Ctrl+E` → **Features**.

## Play mode

Use this to test the level as a player.

- Autoplay is off and no-fail is on. Turn off **No-fail in play mode** if you want to be able to fail.
- The timeline and all Sapphire windows are hidden, except the pitch bar.
- You can't place or delete tiles, so a stray key can't change the level.
- The power button is hidden too. Use the mode chip, `Alt+M` or `Ctrl+E` to leave.

Autoplay and no-fail are set when you enter the mode and when a playtest starts. You can still change them during a run.

## Hitsounds

The chip beside the mode chip turns the editor's hitsounds off and on, including PlaySound events. `Alt+H` does the same. The game's volume setting doesn't change.

Every hitsound menu has a `▶` button that plays the sound.

## Pitch

The pitch bar at the bottom left changes the playback speed, and hitsounds follow it. It doesn't change the level. **Reset** goes back to normal.

## Autoplay

**Autoplay pause** in `Ctrl+E` → **Features** lets you pause and resume autoplay during a playtest. The key is `Space` unless you change it in the settings. **Hide editor UI during autoplay** and **Hide game UI during autoplay** are there as well. These are the game's own settings, so a change here also changes them in the game.

## Moving the camera

`W`, `A`, `S` and `D` move the camera while no tile is selected.

## Angle readout

The readout shows the angle and tempo of the selected tile:

`Angle 90° at 120 BPM (240 eff BPM)`

- **120 BPM** is the tempo at that tile, after SetSpeed.
- **240 eff BPM** is how fast the tile is hit. A 90° tile takes half a beat, so it counts double. **Effective BPM** in **Features** turns this off.
- `150° to next beat` is the angle that puts the next tile on the beat. The readout says `on beat` when the tile is already there. **Angle to next beat** in the settings turns this off.
- A note sign shows common lengths, such as ♩ for 180° and ♪ for 90°. It counts in the chart's own tempo, so 90° at double speed shows ♬.
