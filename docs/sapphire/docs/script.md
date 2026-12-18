# Script

A script adds logic to a level: it can react to keys, count hits, and run events when a condition is true.
The script compiles into ordinary events, so the level plays without the mod.

Open the script editor with **Script** in the [level settings](level-settings.md). It marks errors while you
type.

- **Compile** writes the events into the level, and replaces the ones it wrote last time.
- **Remove** deletes the compiled events, and turns the templates back on.
- **Help** shows the language reference.

## Templates

A *template* is an ordinary event that a script runs. `run flash` plays the events that have the tag `flash`.
**Compile** puts working copies of those events on the *host tile* and turns the originals off. The host tile
is tile 0. Write `host N` to use tile N instead.

## Example: Flash the screen on the third press

This example counts presses of the `Up` key, and plays a flash on every third press.

1. Make the flash: add the events of the flash to any tile, and give each of them the tag `flash`.
2. Open the level settings, and choose **Script**. The script editor opens.
3. Type this script:

    ```text
    counter hits 0..3 wrap
    on key Up nohit:
        hits += 1
        if hits == 3:
            run flash
    ```

    No line is marked as an error.

4. Press **Compile**. The script's events are written to tile 0, and the original flash events are turned off.
5. Press `Space` to playtest from the start of the level. Every third press of `Up` plays the flash.

To change the script, edit it and press **Compile** again. The events from the previous compile are replaced.

## Example: Combine flags, counters and conditions

```text
flag lights                    # off / on
counter hits 0..3 wrap         # stops at the ends without wrap
on key Up nohit:               # Up Down Left Right Action1 Action2 Confirm Any · release · nohit
    toggle lights
    hits += 1
    if hits == 3:
        run flash              # copies every event tagged "flash"
when lights:                   # runs each time the condition becomes true
    run grey
on miss at 40:                 # hit judgements work per tile and can only run
    run shake
```

## Script language

| Part | Syntax |
|------|--------|
| On/off value | `flag name` |
| Number | `counter name lo..hi`. Add `wrap` to go back to the start after the end. |
| Named states | `state mode = calm, wild` |
| Comparisons | `== != < > <= >=`, with `and`, `or` and `not` |
| Key press | `on key Up:`. The keys are `Up`, `Down`, `Left`, `Right`, `Action1`, `Action2`, `Confirm` and `Any`. Add `release` to react when the key is let go. |
| Condition | `when …:` runs each time the condition becomes true. |
| Hit judgement | `on miss at 40:` works on one tile, and can only use `run`. |

A key press also counts as a hit. Add `nohit` to stop that.

## Script state and compilation

While the level plays, the game can change which events a key runs. The compiler uses this as memory: it
makes one group of events for each combination of state and key.

## Script limits

- Events that change the path or the timing, such as SetSpeed, Twirl and Pause, cannot be used with `run`.
  They are skipped.
- All variables together can have at most **256** combinations.
- Test from the start of the level.
