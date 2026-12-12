# Multitrack

A multitrack is a second track that plays beside the main one, with its own planets and BPM. The level still plays without the mod.

## Making one

Right-click and choose one of these:

- **Create multitrack here**, on a single tile, starts an empty track at that tile.
- **Create multitrack from selection** or **from picked tiles** moves those tiles onto a new track. They are hidden on the main track but you still press them there. The first tile and midspins are skipped. Deleting the multitrack shows the tiles again.

## The track editor

The track editor opens the multitrack as if it were the level, so the game's tools and Sapphire's all work on it. The main track stays visible behind it, dimmed. Playtesting plays the track in sync with the song.

To open it, right-click the tile the track starts from and choose **Edit multitrack**, or click one of the track's tiles or planets.

**Back to main** returns to the level and writes your changes as one undo step. The chip at the top does the same, and so does `Esc` with nothing selected. While you are in the track editor, undo only affects the track.

You can set a key for **Multitrack: edit as track / back** in `Ctrl+E` → **Keybinds** → **Tools**. It has none by default.

### Quick edit

**Quick edit (tile keys)** in the multitrack window changes the track without leaving the level. Tile keys add tiles after the cursor, `Backspace` deletes, `←` / `→` move, `I` adds a Twirl and `Esc` leaves. **Edit as track** goes back to the track editor.

Once the track has a SetSpeed, Pause, Hold or PositionTrack event, its BPM and tiles can only be changed in the track editor.

## Pressing its hits

**Press its hits on the main track** is on for new tracks. The player then has to press the track's beats too. Sapphire splits the main tiles with invisible midspins, so no tile moves in place or time.

Sapphire updates the hits when you press Play. Hits that land on a midspin, Pause or free-roam tile are skipped, and a message shows how many.

Turn it off for a track that is only decoration.

## Settings

| Setting | What it does |
|---------|--------------|
| **BPM** | The track's tempo. In the track editor, use the song settings instead. |
| **Start (host beats)** | How many beats after its tile the track starts. |
| **Position X**, **Position Y** | Moves the whole track. |
| **Relative to** | **Tile** keeps the track at its place in the level. **Camera** keeps it in place on screen. |
| **Size**, **Track colour**, **Planet colour** | How the track looks. |
| **Over the main track** | Draws the track above the main one instead of below. |
| **Layer (higher on top)** | The order between several multitracks. |
| **Hidden outside its run** | Shows the track only while it plays. |
| **Tile animation** | **Like the main track** copies how the main track's tiles appear and disappear. **Custom** gives you your own settings. |
| **Fake end tile** | Puts a portal on the last tile. |
| **Hit event tag** | Events with this tag are copied onto every hit of the track. Turn the originals off. |
| **Hitsound** | Plays on every hit. `▶` lets you listen first. |

**Advanced** adds the track style, the opacity and the fade times. With **Custom** animation it also has the **Start animation** and **End animation** presets, such as **Grow and spin** or **Fall**.

## Limits

RecolorTrack, holds, free roam and cameras that follow the player can't be drawn on a multitrack. A message tells you how many were left out.
