# Multitrack

A multitrack is a second track that plays beside the main one, with its own planets and BPM. A level with
multitracks plays without the mod.

## Create a Multitrack

Right-click a tile and choose:

- **Create multitrack here**, for an empty track at that tile.
- **Create multitrack from selection** or **Create multitrack from picked tiles**, to move those tiles to a new
  track. They are hidden on the main track but still pressed there. The first tile and midspins are skipped.
  Deleting the multitrack shows them again.

## Track Editor

![The track editor: the Multitrack window, the tiles of the multitrack and the dimmed main track](assets/multitrack.webp)

1. **Advanced**: track style, opacity and fades.
2. **Back to main**: returns to the level.
3. **Press its hits on the main track**: the player presses the beats of the multitrack.
4. **Fingers per tapped hold**: the number of keys that start a tapped hold.

The track editor opens a multitrack as if it were the level, so the game's tools and Sapphire's work on it. The
main track stays dimmed behind it, and a playtest is in time with the song.

Right-click the tile the track starts from and choose **Edit multitrack**, or click one of the track's tiles or
planets. **Back to main**, or `Esc` with nothing selected, returns to the level and writes your changes as one
undo step. The key **Multitrack: edit as track / back** does both once you
[set it](keybindings.md#change-a-key).

### Quick Edit

**Quick edit (tile keys)** changes the track without leaving the level: tile keys add tiles, `Backspace` deletes,
`←` and `→` move the cursor, `I` adds a Twirl, and `Esc` leaves. A track with a SetSpeed, Pause, Hold or
PositionTrack can change its BPM and tiles only in the track editor (**Edit as track**).

## Press Hits on the Main Track

**Press its hits on the main track** (on for new tracks) makes the player press the track's beats as well.
Sapphire splits main tiles with invisible midspins, so no tile moves. It updates the hits when you press Play;
hits on a midspin, Pause or free-roam tile are skipped and counted. Turn it off for a decorative track.

For a hit inside a hold:

- **Fingers per tapped hold** (1 to 10, default 1) starts each such hold as a chord of that many keys. Releasing
  one before the hold ends is a death. Without Sapphire, players still press the chord but can release all keys
  but one around each hit.
- **Mute hold sounds in tapped holds** (on by default) silences the hold sounds between the first and last hit.
- A hit off the beat makes Sapphire draw the hold's line as a picture beside the level (`sapphire-hold-….png`).
  Share it with the level.

## Multitrack Settings

| Setting | Purpose |
|---------|--------------|
| **BPM** | The track's tempo |
| **Start (host beats)** | Beats after its tile at which the track starts |
| **Position X**, **Position Y** | Moves the whole track |
| **Relative to** | **Tile**: stays in the level. **Camera**: stays on the screen |
| **Size**, **Track color**, **Planet color** | Appearance |
| **Over the main track** | Draws above the main track |
| **Layer (higher on top)** | Order between multitracks |
| **Hidden outside its run** | Shows the track only while it plays |
| **Tile animation** | **Like the main track** or **Custom**, with **Start animation** and **End animation** presets |
| **Fake end tile** | A portal on the last tile |
| **Hit event tag** | Events with this tag are copied onto every hit; turn the originals off |
| **Hitsound** | Plays on every hit; `▶` previews it |

**Advanced** adds the track style, opacity and fade times. RecolorTrack events, holds, free roam and cameras that
follow the player cannot be drawn on a multitrack.
