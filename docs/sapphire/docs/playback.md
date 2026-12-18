# Edit and Play mode

The editor is always in one of two modes: Edit mode for charting, and Play mode for testing the level as a
player. Switch between them with `Alt+M`, or with the first chip above the right end of the timeline. The chip
shows a pencil in Edit mode and two planets in Play mode.

## Edit mode

Use Edit mode for charting. The game's difficulty, no-fail and autoplay icons and the hit error meter are
hidden, and so are the overlays and key viewers of Prism mods.

Autoplay turns on when you start a playtest. To play the level yourself in Edit mode, turn off
**Autoplay in edit mode** in the settings (`Alt+E` → **Features**).

## Play mode

Use Play mode to test the level as a player.

- Autoplay is off, and no-fail is on. Turn off **No-fail in play mode** if you want to be able to fail.
- The timeline and all Sapphire windows are hidden, except the pitch bar.
- You cannot place or delete tiles, so a stray key cannot change the level.
- The power button is also hidden. Use the mode chip, `Alt+M` or `Alt+E` to leave.

Autoplay and no-fail are set when you enter the mode and when a playtest starts. You can still change them
during a run.

## Example: Play a section yourself

1. Click the tile where the section starts.
2. Press `Alt+M`. The chip shows two planets, and the timeline and Sapphire's windows are hidden.
3. Press `Space`. The playtest starts from the selected tile, with autoplay off, so you play the section
   yourself. Because no-fail is on, a miss does not end the run.
4. Press `Esc` to stop the playtest.
5. Press `Alt+M` again. The chip shows a pencil, and the timeline and windows return.

## Hitsounds

The chip beside the mode chip turns the editor's hitsounds off and on, including PlaySound events. `Alt+H` does
the same. The game's volume setting does not change.

Every hitsound menu has a `▶` button that plays the sound.

## Pitch bar

The pitch bar at the bottom left changes the playback speed, and the hitsounds follow it. It does not change
the level. **Reset** returns to normal speed.

## Autoplay options

**Autoplay pause**, in the settings (`Alt+E` → **Features**), lets you pause and resume autoplay during a
playtest. The key is `Space` unless you change it in the settings. **Hide editor UI during autoplay** and
**Hide game UI during autoplay** are in the same place. These two are the game's own settings, so a change here
also changes them in the game.

## Move the camera

`W`, `A`, `S` and `D` move the camera while no tile is selected.

## Angle readout

The readout shows the angle and the tempo of the selected tile, for example:

`Angle 90° at 120 BPM (240 eff BPM)`

- **120 BPM** is the tempo at that tile, after any SetSpeed.
- **240 eff BPM** (the effective BPM) is how fast the tile is hit. A 90° tile takes half a beat, so it counts
  double. **Effective BPM**, on the **Features** tab, turns this part off.
- `150° to next beat` is the angle that puts the next tile on the beat. The readout says `on beat` when the tile
  is already on the beat. **Angle to next beat** in the settings turns this part off.
- A note sign shows common lengths, such as ♩ for 180° and ♪ for 90°. It counts in the chart's own tempo, so 90°
  at double speed shows ♬.
