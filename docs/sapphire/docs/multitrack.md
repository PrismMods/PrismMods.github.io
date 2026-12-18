# Multitrack

A multitrack is a second track that plays beside the main one, with its own planets and its own BPM. Use it
for a melody or a counter-rhythm that should be visible at the same time as the main track. A level with
multitracks still plays without the mod.

## Create a multitrack

Right-click a tile, and choose one of these actions:

- **Create multitrack here**, on a single tile, starts an empty track at that tile.
- **Create multitrack from selection**, or **Create multitrack from picked tiles**, moves those tiles onto a
  new track. The tiles are hidden on the main track, but the player still presses them there. The first tile
  of the level and midspins are skipped. Deleting the multitrack shows the tiles again.

## Track editor

The track editor opens the multitrack as if it were the level, so that both the game's tools and Sapphire's
tools work on it. The main track stays visible behind it, dimmed. A playtest plays the track in sync with the
song.

To open the track editor, right-click the tile the track starts from and choose **Edit multitrack**, or click
one of the track's tiles or planets.

**Back to main** returns to the level and writes your changes as one undo step. The chip at the top of the
screen does the same, and so does `Esc` while nothing is selected. While you are in the track editor, undo
only affects the track.

You can set a key for **Multitrack: edit as track / back** in the settings (`Alt+E` → **Keybinds** →
**Tools**). It has no key by default; [Keybindings](keybindings.md#change-a-key) shows how to set one.

### Example: Move a counter-melody onto its own track

1. Select the tiles of the counter-melody: click the first tile, then hold `Shift` and click the last tile.
2. Right-click inside the selection, and choose **Create multitrack from selection**. The tiles leave the main
   track and appear as a separate track with its own planets.
3. Right-click the tile where the new track starts, and choose **Edit multitrack**. The track editor opens.
   The main track is dimmed behind it, and a chip at the top shows that you are editing a multitrack.
4. Change the track with the usual tools. For example, select a tile and press `I` in quick chart mode to add
   a Twirl.
5. Press `Space` to playtest. The multitrack plays in time with the song.
6. Press **Back to main**. The editor returns to the level, and your changes are saved as one undo step.

### Quick edit

**Quick edit (tile keys)** in the multitrack window changes the track without leaving the level. The tile keys
add tiles after the cursor, `Backspace` deletes a tile, `←` and `→` move the cursor, `I` adds a Twirl, and
`Esc` leaves. **Edit as track** switches to the track editor.

Once the track has a SetSpeed, Pause, Hold or PositionTrack event, its BPM and tiles can be changed only in
the track editor.

## Press hits on the main track

**Press its hits on the main track** is on for new tracks. With it on, the player also presses the beats of
the multitrack. Sapphire splits the main tiles with invisible midspins to make room for these hits, so no tile
moves in place or in time.

Sapphire updates the hits when you press Play. Hits that land on a midspin, a Pause or a free-roam tile are
skipped, and a message shows how many were skipped.

Turn the setting off for a track that is only decoration.

## Multitrack settings

| Setting | What it does |
|---------|--------------|
| **BPM** | The track's tempo. In the track editor, use the song settings instead. |
| **Start (host beats)** | How many beats after its tile the track starts. |
| **Position X**, **Position Y** | Moves the whole track. |
| **Relative to** | **Tile** keeps the track at its place in the level. **Camera** keeps it in place on the screen. |
| **Size**, **Track colour**, **Planet colour** | How the track looks. |
| **Over the main track** | Draws the track above the main track instead of below it. |
| **Layer (higher on top)** | The order between several multitracks. |
| **Hidden outside its run** | Shows the track only while it plays. |
| **Tile animation** | **Like the main track** copies how the main track's tiles appear and disappear. **Custom** gives the track its own settings. |
| **Fake end tile** | Puts a portal on the last tile. |
| **Hit event tag** | Events with this tag are copied onto every hit of the track. Turn the original events off. |
| **Hitsound** | Plays on every hit. `▶` plays the sound so that you can hear it first. |

**Advanced** adds the track style, the opacity and the fade times. With **Custom** animation, it also has the
**Start animation** and **End animation** presets, such as **Grow and spin** or **Fall**.

## Unsupported events

RecolorTrack events, holds, free roam, and cameras that follow the player cannot be drawn on a multitrack. A
message tells you how many were left out.
