# Script

A script reacts to keys, counts hits and runs events when a condition is true. It compiles into ordinary events,
so the level plays without the mod. Open it with **Script** in the [level settings](level-settings.md).

| Button | Purpose |
|--------|--------------|
| **Compile** | Writes the events, replacing those from the last compile |
| **Remove** | Deletes them and turns the templates back on |
| **Help** | The language reference |

## Templates

A *template* is an event that a script runs: `run flash` plays the events tagged `flash`. **Compile** puts working
copies on the *host tile* (tile 0, or `host N`) and turns the originals off.

## Example: Flash the Screen on the Third Press

1. Add the events of a flash to a tile, and tag each of them `flash`.
2. Open **Script** and type:

    ```text
    counter hits 0..3 wrap
    on key Up nohit:
        hits += 1
        if hits == 3:
            run flash
    ```

3. Press **Compile**.
   The original flash events turn off.
4. Press `Space` to playtest from the start.
   Every third press of `Up` flashes.

## Script Language

| Part | Syntax |
|------|--------|
| On/off value | `flag name`; `toggle name` flips it |
| Number | `counter name lo..hi`; `wrap` goes back to the start |
| Named states | `state mode = calm, wild` |
| Comparisons | `== != < > <= >=`, `and`, `or`, `not` |
| Key press | `on key Up:` with `Up`, `Down`, `Left`, `Right`, `Action1`, `Action2`, `Confirm` or `Any`; `release` reacts to letting go; `nohit` stops it counting as a hit |
| Condition | `when lights:` runs each time it becomes true |
| Hit judgement | `on miss at 40:` works on one tile and can only `run` |

## Script Limits

- `run` skips events that change path or timing (SetSpeed, Twirl, Pause and others).
- All variables together can have at most 256 combinations.
- Test from the start of the level.
