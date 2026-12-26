# Edit and Play Mode

Switch modes with `Alt+M`, or with the mode chip above the timeline: a pencil in Edit mode, two planets
in Play mode.

## Edit Mode

Edit mode is for charting. The game's difficulty, no-fail and autoplay icons, the hit error meter and Prism mods'
overlays are hidden. A playtest turns autoplay on; to play yourself, turn off **Autoplay in edit mode**
(**Features** page).

## Play Mode

Play mode tests the level as a player.

- No-fail is on; **No-fail in play mode** turns this off.
- Autoplay stays as you set it; **Autoplay off in play mode** (off by default) switches it off.
- The timeline and Sapphire's windows are hidden, and tiles cannot be placed or deleted.
- Leave with the mode chip or `Alt+M`.

## Playtest Interface

During a playtest, in either mode, the timeline keeps only its chips and the pitch bar. **Timeline while playing**
keeps all of it, and **Hide everything while playing** also removes the chips and pitch bar. Both are off by default.

## Hitsounds and Pitch

The hitsound chip or `Alt+H` mutes editor hitsounds, PlaySound included. The pitch bar changes playback speed
without changing the level; **Reset** restores it.

## Autoplay Options

On the **Features** page, **Enable autoplay pause** (key on the **Keybinds** page, default `Space`),
**Hide editor UI during autoplay** and **Hide game UI during autoplay** are the game's own settings.

## Angle Readout

For example, `Angle 90° at 120 BPM (240 eff BPM)`:

| Part | Meaning |
|------|---------|
| **120 BPM** | Tempo at the tile, after SetSpeed |
| **240 eff BPM** | How fast the tile is hit; **Effective BPM** turns it off |
| `150° to next beat`, `on beat` | The angle that lands the next tile on the beat; **Angle to next beat** turns it off |
| Note sign | The length in the chart's tempo, such as ♩ for 180° |
